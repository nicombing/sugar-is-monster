import os, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

SR = 44100
TOTAL_DUR = 55.0
N = int(SR * TOTAL_DUR)

BASE_AUDIO = r"g:\Playground\Sugar Is Monster\episodes\ep02-si-boba\outputs\audio"
os.makedirs(BASE_AUDIO, exist_ok=True)
os.makedirs(os.path.join(BASE_AUDIO, "vo-custom"), exist_ok=True)

# Locked EP 02 Beat Timings (55.00s total — matches HyperFrames scenes & captions 1:1)
# Beat 1 (Shot 01): 0.00 -> 4.20   | Si Boba Disguise Hook ("Bloop... pop! Lucu kan mutiaraku?...")
# Beat 2A (Shot 02): 4.20 -> 9.00  | Si Boba Pastel Trap ("Warnaku pastel kalem kayak susu biasa...")
# Beat 2B (Shot 03): 9.00 -> 13.00 | Permen Monster O ("Eits! Kok mutiaramu di bawah kedip-kedip sendiri?!")
# Beat 3A (Shot 04): 13.00 -> 15.50| Permen Monster O ("Tarik segelnya... POP!")
# Beat 3B (Shot 05): 15.50 -> 20.50| Si Boba Monster Reveal ("Hehe, ketahuan deh! Aku punya TIGA lapis gula...")
# Beat 4  (Shot 06): 20.50 -> 31.50| Narator 3-Layer Avalanche (35-60g = 9-15 sdt)
# Beat 5A (Shot 07): 31.50 -> 36.20| Narator Scary Output (Sticky teeth + hollow calories)
# Beat 5B (Shot 08): 36.20 -> 42.80| Narator Daily Limit (4-6 sdt vs 9-15 sdt = 2x lipat!)
# Beat 6  (Shot 09): 42.80 -> 50.00| Permen Monster O Smart Swap ("25% sugar, tanpa sirup dinding gelas...")
# Beat 7A (Shot 10A):50.00 -> 52.30| Si Aren Tease ("Tenang... aku kan pakai gula aren alami~")
# Beat 7B (Shot 10B):52.30 -> 55.00| Brand Sting ("Eh, alami berarti bebas?! Sugar Is Monster...")

def mix_in(buf, clip, start_sec, gain=1.0, pan=0.0):
    i0 = int(start_sec * SR)
    if i0 >= len(buf) or i0 < 0:
        return
    if clip.ndim == 1:
        l_g = gain * np.cos((pan + 1) * np.pi / 4)
        r_g = gain * np.sin((pan + 1) * np.pi / 4)
        clip_st = np.stack([clip * l_g, clip * r_g], axis=1)
    else:
        clip_st = clip * gain
    i1 = min(len(buf), i0 + len(clip_st))
    buf[i0:i1] += clip_st[:i1 - i0]

def env_adsr(n, a=0.005, d=0.05, s=0.5, r=0.05):
    e = np.ones(n, dtype=np.float32)
    na, nd, nr = int(a*SR), int(d*SR), int(r*SR)
    if na > 0: e[:min(na, n)] = np.linspace(0, 1, min(na, n))
    if nd > 0 and na < n: e[na:min(na+nd, n)] = np.linspace(1, s, min(nd, n-na))
    if na+nd < n - nr: e[na+nd:max(na+nd, n-nr)] = s
    if nr > 0 and n > nr: e[n-nr:] = np.linspace(e[n-nr-1] if n > nr else s, 0, nr)
    return e

def pluck(freq, dur=0.22, bright=1.0):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (np.sin(2*np.pi*freq*t) +
           0.45*bright*np.sin(2*np.pi*2*freq*t)*np.exp(-t*18) +
           0.2*bright*np.sin(2*np.pi*3*freq*t)*np.exp(-t*28))
    return (sig * np.exp(-t * 11.0) * env_adsr(n, 0.003, 0.02, 0.6, 0.04)).astype(np.float32)

def marimba(freq, dur=0.28):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = np.sin(2*np.pi*freq*t) + 0.25*np.sin(2*np.pi*4*freq*t)*np.exp(-t*25)
    return (sig * np.exp(-t * 9.0) * env_adsr(n, 0.002, 0.03, 0.5, 0.05)).astype(np.float32)

def sparkle_chime(freq=1760, dur=0.35):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = np.sin(2*np.pi*freq*t) + 0.4*np.sin(2*np.pi*freq*1.5*t) + 0.25*np.sin(2*np.pi*freq*2.0*t)
    return (sig * np.exp(-t * 9.0) * env_adsr(n, 0.002, 0.05, 0.4, 0.08)).astype(np.float32)

def bloop_pop(dur=0.38, pitch_mul=1.0):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = (260 + 500 * np.clip(t / 0.14, 0, 1)) * pitch_mul
    s1 = np.sin(2*np.pi*np.cumsum(f1)/SR) * np.exp(-((t - 0.07)/0.045)**2)
    f2 = (420 + 720 * np.clip((t - 0.18) / 0.12, 0, 1)) * pitch_mul
    s2 = np.sin(2*np.pi*np.cumsum(f2)/SR) * np.exp(-((t - 0.24)/0.04)**2)
    return ((s1 + s2) * 0.65).astype(np.float32)

def whoosh(dur=0.28, f0=250, f1=1600):
    rng = np.random.default_rng(77)
    n = int(SR * dur)
    noise = rng.standard_normal(n).astype(np.float32)
    b, a = butter(2, [min(f0, f1)/(SR/2), min(0.95, max(f0, f1)/(SR/2))], btype='band')
    filt = filtfilt(b, a, noise).astype(np.float32)
    t = np.linspace(0, 1, n)
    return (filt * (np.sin(np.pi * t) ** 1.5) * 0.8).astype(np.float32)

def record_scratch(dur=0.28):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    f = 1650 * np.exp(-t * 9.0) + 180
    return (np.tanh(2.5 * np.sin(2*np.pi*np.cumsum(f)/SR)) * (1 - t/dur) * 0.55).astype(np.float32)

def seal_pop(dur=0.36):
    rng = np.random.default_rng(102)
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    snap = rng.standard_normal(n).astype(np.float32) * np.exp(-t * 50)
    f_pop = 620 * np.exp(-t * 17) + 95
    pop = np.sin(2*np.pi*np.cumsum(f_pop)/SR) * np.exp(-t * 11)
    return (np.tanh((snap * 0.9 + pop * 1.3) * 1.25) * 0.75).astype(np.float32)

def boing_brass(dur=0.65):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    # Goofy bouncy boba-monster brass + elastic boing
    freqs = [116.54, 174.61, 233.08, 293.66]
    sig = np.zeros(n, dtype=np.float32)
    for f in freqs:
        for k in range(1, 6):
            sig += (1.0 / k) * np.sin(2*np.pi*f*k*t) * np.exp(-t * (2.6 + k*0.6))
    boing_f = 190 + 160 * np.sin(2*np.pi*10*t) * np.exp(-t*4)
    boing = np.sin(2*np.pi*np.cumsum(boing_f)/SR) * np.exp(-t*4.5) * 0.45
    return (np.tanh((sig * 0.42 + boing)) * env_adsr(n, 0.01, 0.08, 0.7, 0.22) * 0.65).astype(np.float32)

def heavy_thump(freq=110, dur=0.22):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    f = freq * 2.2 * np.exp(-t * 22) + freq * 0.65
    return (np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t * 14) * 0.78).astype(np.float32)

def sticky_squelch(dur=0.36):
    rng = np.random.default_rng(55)
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    f = 420 + 680 * np.sin(2*np.pi*14*t) * np.exp(-t*3)
    sq = np.sin(2*np.pi*np.cumsum(f)/SR) * (0.6 + 0.4*np.sin(2*np.pi*22*t))
    noise = rng.standard_normal(n).astype(np.float32)
    b, a = butter(2, [500/(SR/2), 1900/(SR/2)], btype='band')
    ns = filtfilt(b, a, noise).astype(np.float32) * 0.35
    return ((sq * 0.45 + ns) * np.sin(np.pi * t / dur)).astype(np.float32)

def pearl_bounce_away(dur=0.52):
    n = int(SR * dur)
    sig = np.zeros(n, dtype=np.float32)
    for i in range(6):
        ts = i * 0.075
        m = int(0.06 * SR)
        t = np.linspace(0, 0.06, m, endpoint=False)
        f = (680 + i * 110) + 520 * (t / 0.06)
        chirp = np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi * t / 0.06)
        idx = int(ts * SR)
        sig[idx:idx+m] += chirp * (0.52 - i * 0.05)
    return sig

def caramel_drip(dur=0.45):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    f1 = 520 + 640 * np.clip((t - 0.05) / 0.12, 0, 1)
    d1 = np.sin(2*np.pi*np.cumsum(f1)/SR) * np.exp(-((t - 0.10)/0.032)**2)
    f2 = 620 + 780 * np.clip((t - 0.24) / 0.12, 0, 1)
    d2 = np.sin(2*np.pi*np.cumsum(f2)/SR) * np.exp(-((t - 0.29)/0.030)**2)
    return ((d1 + d2) * 0.6).astype(np.float32)

# 1. Build 3-Act Musical BGM (126 BPM = bouncy boba groove!)
bgm_buf = np.zeros((N, 2), dtype=np.float32)
beat = 60.0 / 126.0

# Act 1 (0.35 -> 12.9s): Cute bouncy pastel milk-tea pizzicato + harp chimes (G major)
act1_bass = [196.00, 246.94, 293.66, 246.94, 164.81, 220.00, 196.00, 146.83]
act1_mel  = [783.99, 659.25, 587.33, 659.25, 783.99, 880.00, 783.99, 587.33]
t_cur, step = 0.35, 0
while t_cur < 12.8:
    mix_in(bgm_buf, pluck(act1_bass[step % len(act1_bass)], 0.22, bright=0.65), t_cur, gain=0.20, pan=-0.15)
    if step % 2 == 0:
        mix_in(bgm_buf, marimba(act1_mel[(step // 2) % len(act1_mel)], 0.20), t_cur + beat*0.5, gain=0.13, pan=0.2)
    t_cur += beat * 0.5
    step += 1

# Act 2 (15.8 -> 42.6s): Sneaky cheeky layered-monster groove (E minor playful pulse)
act2_bass = [164.81, 196.00, 246.94, 233.08, 164.81, 196.00, 146.83, 123.47]
act2_mel  = [659.25, 783.99, 739.99, 659.25, 587.33, 659.25, 493.88, 587.33]
t_cur, step = 15.8, 0
while t_cur < 42.5:
    mix_in(bgm_buf, pluck(act2_bass[step % len(act2_bass)], 0.21, bright=0.9), t_cur, gain=0.19, pan=-0.2)
    if step % 2 == 1:
        mix_in(bgm_buf, marimba(act2_mel[step % len(act2_mel)], 0.19), t_cur, gain=0.12, pan=0.25)
    t_cur += beat * 0.5
    step += 1

# Act 3 (43.0 -> 49.9s): Fresh bright Mint Glow resolution (C major sunny marimba)
act3_bass = [130.81, 164.81, 196.00, 164.81, 174.61, 220.00, 196.00, 130.81]
act3_mel  = [523.25, 659.25, 783.99, 1046.5, 880.00, 783.99, 659.25, 783.99]
t_cur, step = 43.0, 0
while t_cur < 49.8:
    mix_in(bgm_buf, pluck(act3_bass[step % len(act3_bass)], 0.24, bright=0.7), t_cur, gain=0.19, pan=-0.1)
    mix_in(bgm_buf, marimba(act3_mel[step % len(act3_mel)], 0.22), t_cur, gain=0.13, pan=0.15)
    t_cur += beat * 0.5
    step += 1

# 2. Build Frame-Synced EP 02 Custom Cartoon SFX
sfx_buf = np.zeros((N, 2), dtype=np.float32)

# Shot 01 (0.00s): Playful bloop-pop + cute sparkle chime
mix_in(sfx_buf, bloop_pop(0.38, 1.05), 0.00, gain=0.62)
mix_in(sfx_buf, sparkle_chime(1568, 0.35), 0.36, gain=0.38, pan=0.2)

# Shot 02 (4.20s): Cute pastel harp + eerie pearl blink-blink!
mix_in(sfx_buf, sparkle_chime(1318.5, 0.35), 4.20, gain=0.35, pan=-0.15)
mix_in(sfx_buf, bloop_pop(0.24, 1.45), 7.60, gain=0.45, pan=0.25)
mix_in(sfx_buf, bloop_pop(0.24, 1.65), 8.20, gain=0.45, pan=-0.25)

# Shot 03 (9.00s): Permen Monster O whoosh zip
mix_in(sfx_buf, whoosh(0.28, 320, 1900), 9.00, gain=0.52, pan=-0.3)

# Shot 04 (13.00s): Record scratch + seal peel zip + loud POP! (15.15s)
mix_in(sfx_buf, record_scratch(0.26), 13.00, gain=0.48)
mix_in(sfx_buf, whoosh(0.24, 700, 2600), 14.30, gain=0.36, pan=0.2)
mix_in(sfx_buf, seal_pop(0.36), 15.15, gain=0.75)

# Shot 05 (15.50s): Mischievous boing brass hit + tiny pearl bloop giggles
mix_in(sfx_buf, boing_brass(0.65), 15.50, gain=0.56)
mix_in(sfx_buf, bloop_pop(0.22, 1.8), 16.05, gain=0.32, pan=0.35)
mix_in(sfx_buf, bloop_pop(0.22, 2.0), 16.28, gain=0.28, pan=-0.35)

# Shot 06 (20.50 -> 31.50s): Three chunky layer-drop thumps + 15-spoon pinball ting cascade!
mix_in(sfx_buf, heavy_thump(105, 0.24), 20.80, gain=0.58)  # Lapis 1
mix_in(sfx_buf, heavy_thump(125, 0.24), 22.80, gain=0.60)  # Lapis 2
mix_in(sfx_buf, heavy_thump(150, 0.24), 24.80, gain=0.64)  # Lapis 3
for i in range(15):
    ts = 26.20 + i * (4.60 / 14.0)
    f = 680 * (2 ** (i / 13.0))
    mix_in(sfx_buf, sparkle_chime(f, 0.16), ts, gain=0.29, pan=-0.3 + 0.6*(i/14.0))

# Shot 07 (31.50s): Sticky squelch + tooth alarm ding + hollow bubble pop
mix_in(sfx_buf, sticky_squelch(0.36), 31.55, gain=0.55)
mix_in(sfx_buf, sparkle_chime(1975.5, 0.28), 32.80, gain=0.35)
mix_in(sfx_buf, seal_pop(0.26), 34.90, gain=0.48)

# Shot 08 (36.20s): Clean marimba transition + alert pop on 2X
mix_in(sfx_buf, marimba(880, 0.30), 36.20, gain=0.40)
mix_in(sfx_buf, marimba(1174.66, 0.32), 36.38, gain=0.35)
mix_in(sfx_buf, sparkle_chime(1318.5, 0.28), 40.30, gain=0.34)

# Shot 09 (42.80s): Uplifting DING + fresh sparkle + tiny pearl bounce away (49.1s)
mix_in(sfx_buf, sparkle_chime(1046.5, 0.45), 42.80, gain=0.48)
mix_in(sfx_buf, sparkle_chime(1568.0, 0.45), 42.92, gain=0.40)
mix_in(sfx_buf, pearl_bounce_away(0.52), 49.15, gain=0.54, pan=0.35)

# Shot 10A (50.00s): Sneaky Si Aren caramel drip + curious chime
mix_in(sfx_buf, caramel_drip(0.45), 50.00, gain=0.60, pan=0.35)
mix_in(sfx_buf, sparkle_chime(1396.9, 0.30), 50.45, gain=0.30, pan=0.25)

# Shot 10B (52.30s): Punchy brand sting chord chime (C5-E5-G5-C6)
for j, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
    mix_in(sfx_buf, sparkle_chime(f, 0.85), 52.30 + j*0.045, gain=0.32, pan=-0.2 + j*0.13)

def write_wav(path, arr):
    peak = np.max(np.abs(arr))
    if peak > 0.98:
        arr = arr / peak * 0.96
    wavfile.write(path, SR, (np.clip(arr, -1.0, 1.0) * 32767).astype(np.int16))

sfx_bgm_raw = os.path.join(BASE_AUDIO, "sfx_and_bgm_raw.wav")
sfx_bgm_out = os.path.join(BASE_AUDIO, "sfx_and_bgm.wav")
write_wav(sfx_bgm_raw, bgm_buf * 0.45 + sfx_buf * 0.72)

subprocess.run([
    "ffmpeg", "-y", "-i", sfx_bgm_raw,
    "-af", "loudnorm=I=-16:TP=-1.5:LRA=8",
    "-ar", "44100", "-ac", "2", sfx_bgm_out
], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
os.remove(sfx_bgm_raw)
print(f"EP 02 SFX + 3-ACT BGM STEM READY: {sfx_bgm_out} (55.00s)")
