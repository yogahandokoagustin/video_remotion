#!/usr/bin/env python3
import os, glob, json, re, shutil, subprocess, wave, struct, math

AUDIO_PATH = os.path.join("public", "narasi.mp3")
WAV_TMP = os.path.join("public", "_narasi_tmp_16k.wav")
OUT_JSON = os.path.join("public", "captions.json")
OUT_SRT = os.path.join("public", "narasi.srt")

# 8 kalimat terpisah sesuai jeda napas asli di narasi.mp3
SENTENCES = [
    "Jika kamu memukul bola golf yang mulus sempurna tanpa cekungan, bola itu hanya sanggup terbang setengah jarak dari bola golf biasa.",
    "Pada tahun 1848, bola golf dibuat licin mengilap seperti kelereng agar tampak mewah dan membelah angin tanpa hambatan.",
    "Saat Bodi mengukir 336 cekungan kecil di permukaan bola, para pembuat bola tertawa keras karena mengira bola penyok itu hanya memperlambat laju angin.",
    "Namun masalahnya, udara yang mengalir di atas bola mulus justru terlepas terlalu cepat dan meninggalkan ruang hisap raksasa di belakangnya.",
    "Bayangkan perahu yang menyeret pusaran air lebar di belakangnya.",
    "Tarikan itulah yang menahan kecepatannya.",
    "Cekungan kecil memangkas hambatan udara hingga 50 persen.",
    "Dalam uji pukul, bola mulus langsung jatuh di tengah lapangan, sedangkan bola bercekungan milik Bodi terbang dua kali lebih jauh.",
]

def find_ffmpeg():
    if shutil.which("ffmpeg"):
        return "ffmpeg"
    matches = glob.glob(os.path.join("node_modules", "@remotion", "compositor-*", "ffmpeg.exe"))
    if matches:
        return matches[0]
    raise FileNotFoundError("ffmpeg tidak ditemukan. Jalankan 'npm install' terlebih dahulu.")

def syllable_weight(word: str) -> float:
    w = word.lower()
    w = w.replace("1848", "seribudelapanratusempatpuluhdelapan")
    w = w.replace("336", "tigaratustigapuluhenam")
    w = w.replace("50", "limapuluh")
    vowels = len(re.findall(r"[aiueo]", w))
    weight = max(1.0, float(vowels))
    if "," in word:
        weight += 0.9
    if "." in word or "!" in word:
        weight += 1.2
    return weight

def fmt_srt(ms: int) -> str:
    h = ms // 3600000
    m = (ms % 3600000) // 60000
    s = (ms % 60000) // 1000
    rem = ms % 1000
    return f"{h:02d}:{m:02d}:{s:02d},{rem:03d}"

def main():
    if not os.path.exists(AUDIO_PATH):
        raise FileNotFoundError(f"Letakkan file audio di {AUDIO_PATH} terlebih dahulu.")

    ffmpeg_bin = find_ffmpeg()
    subprocess.run(
        [ffmpeg_bin, "-y", "-i", AUDIO_PATH, "-ar", "16000", "-ac", "1", WAV_TMP],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
    )

    with wave.open(WAV_TMP, "rb") as wf:
        sr = wf.getframerate()
        n = wf.getnframes()
        raw = wf.readframes(n)
    os.remove(WAV_TMP)

    samples = struct.unpack(f"<{n}h", raw)
    total_ms = int(round((n / sr) * 1000))

    # Hitung energi suara per 20ms
    win = int(sr * 0.02)
    rms = []
    for i in range(0, n - win, win):
        chunk = samples[i:i+win]
        rms.append(math.sqrt(sum(c * c for c in chunk) / win) / 32768.0)

    # Deteksi segmen suara (threshold 0.014)
    thresh = 0.014
    speech_blocks = []
    in_sp, start_i = False, 0
    for i, val in enumerate(rms):
        if val > thresh and not in_sp:
            in_sp, start_i = True, i
        elif val <= thresh and in_sp:
            in_sp = False
            if (i - start_i) >= 4:  # minimal 80ms agar noise kecil tidak terhitung
                speech_blocks.append([start_i * 20, i * 20])
    if in_sp and (len(rms) - start_i) >= 4:
        speech_blocks.append([start_i * 20, len(rms) * 20])

    # Gabungkan jeda terkecil hingga tersisa tepat 8 blok kalimat
    while len(speech_blocks) > len(SENTENCES):
        gaps = [speech_blocks[i+1][0] - speech_blocks[i][1] for i in range(len(speech_blocks)-1)]
        min_idx = gaps.index(min(gaps))
        speech_blocks[min_idx][1] = speech_blocks[min_idx+1][1]
        speech_blocks.pop(min_idx + 1)

    if len(speech_blocks) < len(SENTENCES):
        weights = [sum(syllable_weight(w) for w in s.split()) for s in SENTENCES]
        tot_w = sum(weights)
        speech_blocks = []
        cur = 60
        for w in weights:
            dur = int((w / tot_w) * (total_ms - 120))
            speech_blocks.append([cur, cur + dur])
            cur += dur

    captions = []
    srt_lines = []

    print(f"\nDurasi asli narasi.mp3: {total_ms/1000:.2f}s\n")
    for s_idx, (sentence, (seg_start, seg_end)) in enumerate(zip(SENTENCES, speech_blocks)):
        print(f"Kalimat {s_idx+1}: {seg_start/1000:5.2f}s -> {seg_end/1000:5.2f}s | {sentence[:48]}...")
        words = sentence.split()
        w_weights = [syllable_weight(w) for w in words]
        sum_w = sum(w_weights)
        seg_dur = max(300, seg_end - seg_start)
        cursor = seg_start

        for w_i, (word, ww) in enumerate(zip(words, w_weights)):
            w_dur = int(round((ww / sum_w) * seg_dur))
            start_ms = cursor
            end_ms = seg_end if w_i == len(words) - 1 else min(seg_end, cursor + max(60, w_dur))
            cursor = end_ms
            prefix = "" if (s_idx == 0 and w_i == 0) else " "
            captions.append({
                "text": f"{prefix}{word}",
                "startMs": start_ms,
                "endMs": end_ms,
                "timestampMs": (start_ms + end_ms) // 2,
                "confidence": 1.0,
            })

        srt_lines.append(f"{s_idx+1}\n{fmt_srt(seg_start)} --> {fmt_srt(seg_end)}\n{sentence}\n")

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(captions, f, indent=2, ensure_ascii=False)
    with open(OUT_SRT, "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    print(f"\nSUKSES! {len(captions)} kata tersinkronisasi ke {OUT_JSON} & {OUT_SRT}")

if __name__ == "__main__":
    main()
