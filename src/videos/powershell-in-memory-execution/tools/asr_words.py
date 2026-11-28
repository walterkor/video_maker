"""1단계: narration.mp3 → 단어 타임스탬프(asr_words.json). faster-whisper medium, word_timestamps.

    python3 tools/asr_words.py            # 이 영상 폴더(src/videos/<id>/)에서 실행

필요: pip install faster-whisper numpy, ffmpeg. 설치된 PyAV가 faster-whisper의 디코더와 버전이 안 맞는 경우가 있어서
오디오는 ffmpeg으로 직접 16kHz mono로 풀어 넘긴다. 다음 단계는 align_captions.py.
"""
import json
import subprocess
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent
VIDEO = HERE.parent
AUDIO = VIDEO.parents[2] / "public" / VIDEO.name / "narration.mp3"

pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(AUDIO), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                     check=True, capture_output=True).stdout
samples = np.frombuffer(pcm, dtype=np.float32)
model = WhisperModel("medium", device="cpu", compute_type="int8")
segments, _ = model.transcribe(samples, language="ko", word_timestamps=True, vad_filter=False, beam_size=5,
                               condition_on_previous_text=False)
words = [{"s": round(w.start, 3), "e": round(w.end, 3), "w": w.word} for seg in segments for w in seg.words or []]
json.dump({"duration": len(samples) / 16000, "words": words}, open(HERE / "asr_words.json", "w", encoding="utf-8"),
          ensure_ascii=False, indent=0)
print("duration", round(len(samples) / 16000, 2), "words", len(words))
