"""Record the spoken clips that audio.js does not have yet.

Run from the repository root, after `npm run build`:
    pip install piper-tts        # and have ffmpeg on the PATH
    python tools/voice.py en_US-ljspeech-high.onnx vi_VN-vais1000-medium.onnx

The voices come from https://huggingface.co/rhasspy/piper-voices.
To record a line again, delete its entry from audio.js first. Listen to every
new clip: short words sometimes lose their first sound.
"""
import base64
import json
import subprocess
import sys
import tempfile
import wave

from piper import PiperVoice, SynthesisConfig

HEAD = (
    "// Spoken clips, MP3 in base64. English: Piper en_US ljspeech (public domain data).\n"
    "// Vietnamese guide (g-*): Piper vi_VN vais1000 (VAIS-1000 corpus, CC BY 4.0).\n"
    "window.CLIPS = "
)


def record(voice, text):
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        with wave.open(tmp.name, "wb") as out:
            voice.synthesize_wav(text, out, syn_config=SynthesisConfig(length_scale=1.2, noise_scale=0.4, noise_w_scale=0.6))
        mp3 = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", tmp.name, "-af", "adelay=60,apad=pad_dur=0.15,loudnorm=I=-16:TP=-1.5",
             "-ar", "22050", "-ac", "1", "-b:a", "40k", "-f", "mp3", "-"],
            capture_output=True, check=True).stdout
    return base64.b64encode(mp3).decode()


def main(english, vietnamese):
    source = open("audio.js", encoding="utf-8").read()
    clips = json.loads(source[source.index("{"):source.rindex("}") + 1])
    for path, lines in ((english, "tools/texts.json"), (vietnamese, "tools/vi.json")):
        voice = None
        for key, text in json.load(open(lines, encoding="utf-8")).items():
            if key not in clips:
                voice = voice or PiperVoice.load(path)
                clips[key] = record(voice, text)
                print(key, text)
    with open("audio.js", "w", encoding="utf-8") as out:
        out.write(HEAD + json.dumps(clips, indent=0) + ";\n")


if __name__ == "__main__":
    main(*sys.argv[1:3])
