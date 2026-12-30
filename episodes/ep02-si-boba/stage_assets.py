import os, shutil, pathlib
from PIL import Image

BASE = pathlib.Path(r"g:\Playground\Sugar Is Monster")
EP = BASE / "episodes/ep02-si-boba"
OUT = EP / "outputs"
HF = EP / "hyperframes/assets"

for sub in ["keyframes", "logo", "fonts", "audio"]:
    (HF / sub).mkdir(parents=True, exist_ok=True)

# Copy fonts & logos
for f in ["Fredoka-Variable.woff2", "PlusJakartaSans-Variable.woff2"]:
    shutil.copy2(BASE / "src/app/fonts" / f, HF / "fonts" / f)
for f in ["sugar-is-monster-logo-dark.png", "sugar-is-monster-logo-transparent.png", "sugar-is-monster-icon-transparent.png", "sugar-is-monster-avatar-youtube.png"]:
    shutil.copy2(BASE / "assets/logo" / f, HF / "logo" / f)

# Auto-convert any .jpg/.jpeg/.webp dropped by user in outputs/sheets & outputs/keyframes to canonical .png
expected_sheets = ["ep02-si-boba-disguise", "ep02-si-boba-reveal"]
expected_kfs = ["shot-01", "shot-04-thumbnail", "shot-05", "shot-06", "shot-07", "shot-09", "shot-10"]

def normalize_dir(folder, names):
    found = []
    for name in names:
        png_path = folder / f"{name}.png"
        if not png_path.exists():
            for ext in [".jpg", ".jpeg", ".webp"]:
                cand = folder / f"{name}{ext}"
                if cand.exists():
                    Image.open(cand).convert("RGBA").save(png_path)
                    print(f"Converted {cand.name} -> {png_path.name}")
                    break
        if png_path.exists():
            found.append(png_path)
        else:
            print(f"PENDING IMAGE: {png_path}")
    return found

normalize_dir(OUT / "sheets", expected_sheets)
kfs = normalize_dir(OUT / "keyframes", expected_kfs)
for kf in kfs:
    shutil.copy2(kf, HF / "keyframes" / kf.name)

# Stage master audio (or fallback sfx_and_bgm.wav if VO not yet mixed)
master_audio = OUT / "audio/ep02-master-mix.wav"
sfx_bgm = OUT / "audio/sfx_and_bgm.wav"
if master_audio.exists():
    shutil.copy2(master_audio, HF / "audio/ep02-master-mix.wav")
elif sfx_bgm.exists():
    shutil.copy2(sfx_bgm, HF / "audio/ep02-master-mix.wav")
print("Staging check complete!")
