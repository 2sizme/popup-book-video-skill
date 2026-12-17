import argparse
import asyncio
import json
import math
import random
import struct
import subprocess
import tempfile
import wave
from pathlib import Path

FPS = 30


def run_cmd(cmd: list[str]) -> str:
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Command failed: {' '.join(cmd)}\n{res.stderr}")
    return res.stdout.strip()


def probe_duration(path: Path) -> float:
    out = run_cmd([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(path),
    ])
    return float(out)


def clean_en_for_tts(text: str) -> str:
    return (
        text.replace("(", "")
        .replace(")", "")
        .replace("/", " or ")
        .replace("sth", "something")
        .replace("sb", "somebody")
        .strip()
    )


async def tts_to_mp3(text: str, voice: str, out_path: Path):
    import edge_tts
    last_err = None
    for attempt in range(3):
        try:
            communicate = edge_tts.Communicate(text, voice)
            await communicate.save(str(out_path))
            if out_path.exists() and out_path.stat().st_size > 1000:
                return
        except Exception as e:
            last_err = e
        await asyncio.sleep(0.5 * (attempt + 1))
    raise last_err or RuntimeError("Empty TTS audio")


def make_silence_mp3(duration_sec: float, out_path: Path):
    run_cmd([
        "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono",
        "-t", f"{duration_sec:.3f}", "-c:a", "libmp3lame", "-b:a", "128k", str(out_path),
    ])


async def tts_with_fallback(text: str, voices: tuple[str, ...], out_path: Path, fallback_sec: float) -> bool:
    for voice in voices:
        try:
            await tts_to_mp3(text, voice, out_path)
            return True
        except Exception as e:
            print(f"[WARN] {voice} failed ({e})")
    make_silence_mp3(fallback_sec, out_path)
    return False


def concat_audio_with_pauses(parts: list[Path], out_path: Path, pause_sec: float = 0.28):
    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        pause_file = tmp_dir / "pause.mp3"
        make_silence_mp3(pause_sec, pause_file)

        seq = []
        for idx, part in enumerate(parts):
            seq.append(part)
            if idx < len(parts) - 1:
                seq.append(pause_file)

        inputs = []
        filter_parts = []
        for i, p in enumerate(seq):
            inputs.extend(["-i", str(p)])
            filter_parts.append(f"[{i}:a]aresample=44100,aformat=channel_layouts=mono[a{i}]")

        concat_inputs = "".join(f"[a{i}]" for i in range(len(seq)))
        filter_complex = ";".join(filter_parts) + f";{concat_inputs}concat=n={len(seq)}:v=0:a=1[out]"

        run_cmd([
            "ffmpeg", "-y", *inputs, "-filter_complex", filter_complex,
            "-map", "[out]", "-c:a", "libmp3lame", "-b:a", "192k", str(out_path),
        ])


def write_wav(path: Path, samples: list[float], sr: int = 44100):
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for s in samples:
            clamped = max(-1.0, min(1.0, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(frames))


def wav_to_mp3(wav_path: Path, mp3_path: Path, af: str | None = None):
    cmd = ["ffmpeg", "-y", "-i", str(wav_path)]
    if af:
        cmd.extend(["-af", af])
    cmd.extend(["-c:a", "libmp3lame", "-b:a", "192k", str(mp3_path)])
    run_cmd(cmd)


def generate_sfx_and_bgm(audio_dir: Path):
    sr = 44100
    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)

        # Page flip SFX (~0.42s soft paper whoosh)
        rng = random.Random(42)
        n_flip = int(sr * 0.42)
        flip_samples = []
        prev = 0.0
        for i in range(n_flip):
            t = i / sr
            env = math.sin(math.pi * (t / 0.42)) ** 1.4
            white = rng.uniform(-1.0, 1.0)
            prev = 0.65 * prev + 0.35 * white
            flip_samples.append((white - prev * 0.5) * env * 0.42)
        flip_wav = tmp_dir / "flip.wav"
        write_wav(flip_wav, flip_samples, sr)
        wav_to_mp3(flip_wav, audio_dir / "sfx-page-flip.mp3", "bandpass=f=1400:width_type=h:w=1800,volume=0.8")

        # Pop-up SFX (~0.24s warm marimba pop)
        n_pop = int(sr * 0.24)
        pop_samples = []
        for i in range(n_pop):
            t = i / sr
            freq = 360.0 + 380.0 * min(1.0, t / 0.06)
            env = math.exp(-t * 22.0) * min(1.0, t / 0.005)
            val = (math.sin(2 * math.pi * freq * t) + 0.3 * math.sin(4 * math.pi * freq * t)) * env * 0.55
            pop_samples.append(val)
        pop_wav = tmp_dir / "pop.wav"
        write_wav(pop_wav, pop_samples, sr)
        wav_to_mp3(pop_wav, audio_dir / "sfx-popup.mp3")

        # Ding SFX (~0.40s warm chime)
        n_ding = int(sr * 0.40)
        ding_samples = []
        for i in range(n_ding):
            t = i / sr
            env = math.exp(-t * 9.5) * min(1.0, t / 0.004)
            val = (0.65 * math.sin(2 * math.pi * 880.0 * t) + 0.35 * math.sin(2 * math.pi * 1318.5 * t)) * env * 0.45
            ding_samples.append(val)
        ding_wav = tmp_dir / "ding.wav"
        write_wav(ding_wav, ding_samples, sr)
        wav_to_mp3(ding_wav, audio_dir / "sfx-ding.mp3")

        # Soft 16s loopable acoustic-marimba BGM
        bgm_dur = 16.0
        n_bgm = int(sr * bgm_dur)
        bgm_samples = [0.0] * n_bgm
        chords = [
            [261.63, 329.63, 392.00, 493.88],
            [220.00, 261.63, 329.63, 392.00],
            [174.61, 220.00, 261.63, 329.63],
            [196.00, 246.94, 293.66, 329.63],
        ]
        step_dur = 0.5
        for step in range(int(bgm_dur / step_dur)):
            chord = chords[(step // 8) % len(chords)]
            note_freq = chord[step % len(chord)]
            start_idx = int(step * step_dur * sr)
            for j in range(int(0.85 * sr)):
                idx = (start_idx + j) % n_bgm
                t = j / sr
                env = math.exp(-t * 4.5) * min(1.0, t / 0.012)
                tone = (
                    0.75 * math.sin(2 * math.pi * note_freq * t)
                    + 0.25 * math.sin(2 * math.pi * note_freq * 2.0 * t) * math.exp(-t * 8.0)
                )
                bgm_samples[idx] += tone * env * 0.22

        for bar in range(4):
            root_freq = chords[bar][0] * 0.5
            bar_start = int(bar * 4.0 * sr)
            for j in range(int(4.0 * sr)):
                idx = bar_start + j
                t = j / sr
                env = math.sin(math.pi * (t / 4.0)) ** 0.7
                bgm_samples[idx] += math.sin(2 * math.pi * root_freq * t) * env * 0.08

        bgm_wav = tmp_dir / "bgm.wav"
        write_wav(bgm_wav, bgm_samples, sr)
        wav_to_mp3(bgm_wav, audio_dir / "bgm.mp3")


async def generate_all_voiceovers(
    lesson: dict,
    audio_dir: Path,
    voice_en: str,
    voice_vi: str,
    existing_timing: dict | None = None,
):
    timing = {"fps": FPS, "intro": {}, "items": {}, "outro": {}}
    existing_items = (existing_timing or {}).get("items", {})
    vi_voices = (voice_vi, "vi-VN-HoaiMyNeural")
    en_voices = (voice_en, "en-US-GuyNeural")

    intro_text = lesson.get("introSpeech") or f"{lesson.get('lessonTitle', 'Lesson')}: {lesson.get('subtitle', '')}."
    outro_text = lesson.get("outroSpeech") or "Hãy lưu lại bài học và thực hành ngay hôm nay nhé!"

    intro_mp3 = audio_dir / "intro.mp3"
    if intro_mp3.exists() and intro_mp3.stat().st_size > 20000:
        intro_dur = probe_duration(intro_mp3)
    else:
        await tts_with_fallback(intro_text, vi_voices, intro_mp3, 4.5)
        intro_dur = probe_duration(intro_mp3)

    timing["intro"] = {
        "audioFile": "audio/intro.mp3",
        "audioDurationSec": round(intro_dur, 3),
        "durationInFrames": max(135, math.ceil((intro_dur + 1.1) * FPS)),
    }

    for item in lesson["items"]:
        iid = item["id"]
        out_mp3 = audio_dir / f"item-{iid}.mp3"
        if out_mp3.exists() and out_mp3.stat().st_size > 250000 and str(iid) in existing_items:
            timing["items"][str(iid)] = existing_items[str(iid)]
            continue

        term_text = item.get("term") or item.get("idiom") or ""
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            p1, p2, p3, p4 = (
                tmp_dir / "p1.mp3",
                tmp_dir / "p2.mp3",
                tmp_dir / "p3.mp3",
                tmp_dir / "p4.mp3",
            )
            await tts_with_fallback(clean_en_for_tts(term_text) + ".", en_voices, p1, 2.0)
            await tts_with_fallback(item["explanation"], vi_voices, p2, 3.8)
            await tts_with_fallback("For example: " + clean_en_for_tts(item["exampleEn"]), en_voices, p3, 2.8)
            await tts_with_fallback(item["exampleVi"], vi_voices, p4, 2.2)

            d1, d2 = probe_duration(p1), probe_duration(p2)
            concat_audio_with_pauses([p1, p2, p3, p4], out_mp3, pause_sec=0.28)
            total_dur = probe_duration(out_mp3)

            example_cue_sec = 0.55 + d1 + 0.28 + d2 + 0.28
            timing["items"][str(iid)] = {
                "audioFile": f"audio/item-{iid}.mp3",
                "audioDurationSec": round(total_dur, 3),
                "explanationCueFrame": math.ceil((0.55 + d1 + 0.15) * FPS),
                "exampleCueFrame": math.ceil(example_cue_sec * FPS),
                "durationInFrames": math.ceil((0.55 + total_dur + 0.95) * FPS),
            }
            print(f"[TTS] item-{iid}: {total_dur:.2f}s -> {timing['items'][str(iid)]['durationInFrames']} frames")

    outro_mp3 = audio_dir / "outro.mp3"
    if outro_mp3.exists() and outro_mp3.stat().st_size > 20000:
        outro_dur = probe_duration(outro_mp3)
    else:
        await tts_with_fallback(outro_text, vi_voices, outro_mp3, 5.0)
        outro_dur = probe_duration(outro_mp3)

    timing["outro"] = {
        "audioFile": "audio/outro.mp3",
        "audioDurationSec": round(outro_dur, 3),
        "durationInFrames": max(150, math.ceil((outro_dur + 1.2) * FPS)),
    }
    return timing


def main():
    parser = argparse.ArgumentParser(description="Generate bilingual Edge TTS + procedural SFX + timing.json")
    parser.add_argument("--lesson", default="data/lesson.json")
    parser.add_argument("--audio-dir", default="remotion-video/public/audio")
    parser.add_argument("--timing-out", default="remotion-video/src/data/timing.json")
    parser.add_argument("--voice-en", default="en-GB-OliverNeural")
    parser.add_argument("--voice-vi", default="vi-VN-NamMinhNeural")
    args = parser.parse_args()

    lesson_path = Path(args.lesson)
    audio_dir = Path(args.audio_dir)
    timing_out = Path(args.timing_out)
    audio_dir.mkdir(parents=True, exist_ok=True)
    timing_out.parent.mkdir(parents=True, exist_ok=True)

    with open(lesson_path, "r", encoding="utf-8") as f:
        lesson = json.load(f)

    existing_timing = None
    if timing_out.exists():
        with open(timing_out, "r", encoding="utf-8") as f:
            existing_timing = json.load(f)

    if not all((audio_dir / name).exists() for name in ("sfx-page-flip.mp3", "sfx-popup.mp3", "sfx-ding.mp3", "bgm.mp3")):
        generate_sfx_and_bgm(audio_dir)

    timing = asyncio.run(generate_all_voiceovers(lesson, audio_dir, args.voice_en, args.voice_vi, existing_timing))
    with open(timing_out, "w", encoding="utf-8") as f:
        json.dump(timing, f, indent=2, ensure_ascii=False)
    print(f"Audio + timing generated: {timing_out}")


if __name__ == "__main__":
    main()
