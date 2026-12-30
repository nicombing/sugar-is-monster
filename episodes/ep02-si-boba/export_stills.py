import os, subprocess, pathlib

BASE = pathlib.Path(r"g:\Playground\Sugar Is Monster")
EP = BASE / "episodes" / "ep02-si-boba"
OUT_VIDEO = EP / "outputs" / "video"
OUT_CAR = EP / "outputs" / "carousel"
STILLS_DIR = EP / "stills-src"
STILLS_DIR.mkdir(parents=True, exist_ok=True)
OUT_VIDEO.mkdir(parents=True, exist_ok=True)
OUT_CAR.mkdir(parents=True, exist_ok=True)

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

def uri(p):
    return pathlib.Path(p).resolve().as_uri()

FONT_FREDOKA = uri(BASE / "src/app/fonts/Fredoka-Variable.woff2")
FONT_PJS = uri(BASE / "src/app/fonts/PlusJakartaSans-Variable.woff2")
LOGO_TRANS = uri(BASE / "assets/logo/sugar-is-monster-logo-transparent.png")
LOGO_DARK = uri(BASE / "assets/logo/sugar-is-monster-logo-dark.png")
ICON_O = uri(BASE / "assets/logo/sugar-is-monster-icon-transparent.png")
SHEET_DISGUISE = uri(EP / "outputs/sheets/ep02-si-boba-disguise.png")
SHEET_REVEAL = uri(EP / "outputs/sheets/ep02-si-boba-reveal.png")
SHOT_04 = uri(EP / "outputs/keyframes/shot-04-thumbnail.png")
SHOT_09 = uri(EP / "outputs/keyframes/shot-09.png")
SHOT_10 = uri(EP / "outputs/keyframes/shot-10.png")

COMMON_CSS = f"""
@font-face {{
  font-family: 'Fredoka';
  src: url('{FONT_FREDOKA}') format('woff2');
  font-weight: 400 700;
}}
@font-face {{
  font-family: 'Plus Jakarta Sans';
  src: url('{FONT_PJS}') format('woff2');
  font-weight: 400 800;
}}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ overflow: hidden; font-family: 'Fredoka', sans-serif; }}
"""

def render_html(name, html, w, h, out_png):
    html_path = STILLS_DIR / f"{name}.html"
    html_path.write_text(html, encoding="utf-8")
    cmd = [
        CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
        f"--window-size={w},{h}", "--force-device-scale-factor=1",
        f"--screenshot={str(out_png)}", html_path.resolve().as_uri(),
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    print(f"EXPORTED: {out_png} ({w}x{h})")

# 1. Cover Thumbnail (1080x1920, 1:1 safe center)
thumb_html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
{COMMON_CSS}
body {{ width: 1080px; height: 1920px; position: relative; background: #311832; }}
.bg {{ position: absolute; inset: 0; width: 1080px; height: 1920px; object-fit: cover; }}
.vignette {{ position: absolute; inset: 0; background: linear-gradient(180deg, rgba(49,24,50,0.48) 0%, rgba(49,24,50,0) 24%, rgba(49,24,50,0) 68%, rgba(49,24,50,0.74) 100%); }}
.top-headline {{ position: absolute; left: 70px; right: 70px; top: 300px; text-align: center; }}
.headline-text {{
  display: inline-block; font-size: 96px; font-weight: 700; line-height: 1.02; color: #FEFDF9;
  text-shadow:
    -6px -6px 0 #311832, 6px -6px 0 #311832, -6px 6px 0 #311832, 6px 6px 0 #311832,
    0 -6px 0 #311832, 0 6px 0 #311832, -6px 0 0 #311832, 6px 0 0 #311832,
    0 14px 0 #311832;
}}
.headline-text .hi {{ color: #E75B62; }}
.bottom-bar {{ position: absolute; left: 80px; right: 80px; bottom: 250px; display: flex; flex-direction: column; align-items: center; gap: 18px; }}
.sub-pill {{
  background: #FCEBD1; color: #311832; border: 7px solid #311832;
  border-radius: 999px; padding: 14px 38px; font-size: 44px; font-weight: 700;
  box-shadow: 0 10px 0 #311832;
}}
.logo {{ width: 340px; filter: drop-shadow(0 0 5px #FEFDF9) drop-shadow(0 0 5px #FEFDF9) drop-shadow(0 8px 0 #311832); }}
</style></head><body>
  <img class="bg" src="{SHOT_04}" />
  <div class="vignette"></div>
  <div class="top-headline"><div class="headline-text">GULA<br/><span class="hi">BERLAPIS?!</span></div></div>
  <div class="bottom-bar">
    <div class="sub-pill">MONSTER #02 · SI BOBA</div>
    <img class="logo" src="{LOGO_TRANS}" />
  </div>
</body></html>"""
render_html("ep02-thumbnail", thumb_html, 1080, 1920, OUT_VIDEO / "ep02-thumbnail.png")

def slide_shell(bg_css, body_html, footer_dark=False, slide_num=1):
    f_col = "rgba(254,253,249,0.88)" if footer_dark else "#6D4467"
    pill_bg = "rgba(254,253,249,0.14)" if footer_dark else "#FCEBD1"
    pill_col = "#FEFDF9" if footer_dark else "#311832"
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
{COMMON_CSS}
body {{ width: 1080px; height: 1350px; position: relative; {bg_css} }}
.slide-foot {{ position: absolute; left: 56px; right: 56px; bottom: 38px; display: flex; align-items: center; justify-content: space-between; z-index: 20; }}
.foot-brand {{ display: flex; align-items: center; gap: 14px; }}
.foot-brand img {{ height: 48px; object-fit: contain; }}
.foot-handle {{ font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 24px; color: {f_col}; }}
.foot-pill {{ background: {pill_bg}; color: {pill_col}; border: 3px solid #311832; padding: 8px 22px; border-radius: 999px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 24px; }}
</style></head><body>
{body_html}
<div class="slide-foot">
  <div class="foot-brand"><img src="{ICON_O}" /><span class="foot-handle">@sugarismonster</span></div>
  <div class="foot-pill">{slide_num} / 6</div>
</div>
</body></html>"""

# Slide 01 — Cover
s1_body = f"""
<style>
  .s1-bg {{ position: absolute; inset: 0; width: 1080px; height: 1350px; object-fit: cover; object-position: 50% 42%; }}
  .s1-grad {{ position: absolute; inset: 0; background: linear-gradient(180deg, rgba(49,24,50,0.74) 0%, rgba(49,24,50,0.08) 32%, rgba(49,24,50,0.06) 66%, rgba(49,24,50,0.88) 100%); }}
  .s1-head {{ position: absolute; left: 56px; right: 56px; top: 52px; text-align: center; }}
  .s1-h1 {{ font-size: 76px; font-weight: 700; color: #FEFDF9; line-height: 1.05; text-shadow: -4px -4px 0 #311832, 4px -4px 0 #311832, -4px 4px 0 #311832, 4px 4px 0 #311832, 0 9px 0 #311832; }}
  .s1-bottom {{ position: absolute; left: 56px; right: 56px; bottom: 118px; display: flex; flex-direction: column; align-items: center; gap: 18px; }}
  .s1-pill {{ background: #E75B62; color: #FEFDF9; border: 6px solid #311832; border-radius: 28px; padding: 16px 34px; font-size: 46px; font-weight: 700; box-shadow: 0 10px 0 #311832; text-align: center; }}
  .s1-swipe {{ background: #FCEBD1; color: #311832; border: 4px solid #311832; border-radius: 999px; padding: 10px 28px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 28px; }}
</style>
<img class="s1-bg" src="{SHOT_04}" />
<div class="s1-grad"></div>
<div class="s1-head"><div class="s1-h1">UDAH LESS SUGAR…</div></div>
<div class="s1-bottom">
  <div class="s1-pill">KOK BOBA MASIH MANIS?!</div>
  <div class="s1-swipe">Geser buat bongkar 3 lapisnya 👉</div>
</div>
"""
render_html("slide-01", slide_shell("background: #311832;", s1_body, footer_dark=True, slide_num=1), 1080, 1350, OUT_CAR / "slide-01.png")

# Slide 02 — 3 Lapis Gula di Dalam 1 Gelas
s2_body = f"""
<style>
  .s2-wrap {{ padding: 56px 56px 120px 56px; height: 100%; display: flex; flex-direction: column; gap: 28px; }}
  .s2-top {{ display: flex; align-items: center; justify-content: space-between; gap: 24px; }}
  .s2-kicker {{ display: inline-block; background: #F6B0B0; color: #311832; border: 4px solid #311832; border-radius: 999px; padding: 8px 22px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 24px; margin-bottom: 12px; }}
  .s2-h1 {{ font-size: 62px; font-weight: 700; color: #311832; line-height: 1.06; }}
  .s2-art-box {{ position: relative; width: 320px; height: 320px; flex-shrink: 0; background: #FCEBD1; border: 5px solid #311832; border-radius: 36px; box-shadow: 0 10px 0 #311832; display: flex; align-items: center; justify-content: center; overflow: hidden; }}
  .s2-art-box img.cup {{ width: 295px; height: 295px; object-fit: contain; }}
  .s2-art-box img.det {{ position: absolute; left: 8px; bottom: 8px; width: 112px; height: 112px; object-fit: contain; filter: drop-shadow(0 5px 0 rgba(49,24,50,0.35)); }}
  .s2-list {{ display: flex; flex-direction: column; gap: 22px; flex: 1; justify-content: center; }}
  .s2-card {{ background: #FFFFFF; border: 5px solid #311832; border-radius: 28px; box-shadow: 0 8px 0 #311832; padding: 24px 28px; display: flex; align-items: flex-start; gap: 22px; }}
  .s2-num {{ width: 64px; height: 64px; flex-shrink: 0; border-radius: 20px; background: #DA934B; color: #FEFDF9; border: 4px solid #311832; display: flex; align-items: center; justify-content: center; font-size: 38px; font-weight: 700; }}
  .s2-card h3 {{ font-size: 33px; font-weight: 700; color: #311832; margin-bottom: 6px; }}
  .s2-card p {{ font-family: 'Plus Jakarta Sans', sans-serif; font-size: 25px; font-weight: 600; color: #4A314C; line-height: 1.35; }}
</style>
<div class="s2-wrap">
  <div class="s2-top">
    <div>
      <div class="s2-kicker">RAHASIA GULA BERLAPIS SI BOBA</div>
      <h1 class="s2-h1">3 Lapis Gula di<br/>Dalam 1 Gelas</h1>
    </div>
    <div class="s2-art-box">
      <img class="cup" src="{SHEET_DISGUISE}" />
      <img class="det" src="{ICON_O}" />
    </div>
  </div>
  <div class="s2-list">
    <div class="s2-card">
      <div class="s2-num">1</div>
      <div><h3>Lapis 1 — Sirup Teh Susu</h3><p>Pemanis dasar yang sudah dicampur di dalam minuman teh dan susu/krimer.</p></div>
    </div>
    <div class="s2-card">
      <div class="s2-num" style="background:#6D4467;">2</div>
      <div><h3>Lapis 2 — Sirup Dinding Gelas</h3><p>Hiasan garis <i>brown sugar</i> pekat di sekeliling dinding gelas yang diam-diam menambah gula.</p></div>
    </div>
    <div class="s2-card">
      <div class="s2-num" style="background:#E75B62;">3</div>
      <div><h3>Lapis 3 — Mutiara Rendaman Gula</h3><p>Boba kenyal dimasak &amp; direndam cairan gula merah—tetap manis meski tehnya less sugar!</p></div>
    </div>
  </div>
</div>
"""
render_html("slide-02", slide_shell("background: #FEFDF9;", s2_body, footer_dark=False, slide_num=2), 1080, 1350, OUT_CAR / "slide-02.png")

# Slide 03 — 15 Countable Teaspoons (3x5 Grid!)
spoon_svg = """<svg viewBox="0 0 120 70" width="90" height="52"><ellipse cx="36" cy="36" rx="28" ry="18" fill="#FEFDF9" stroke="#311832" stroke-width="5"/><path d="M16 32 Q36 10 56 32" fill="#FFFFFF" stroke="#311832" stroke-width="4"/><circle cx="28" cy="24" r="2.2" fill="#DA934B"/><circle cx="42" cy="22" r="2.2" fill="#DA934B"/><rect x="60" y="31" width="52" height="10" rx="5" fill="#D5D2DC" stroke="#311832" stroke-width="4.5"/></svg>"""
spoons_grid = "".join(f'<div class="s3-sp">{spoon_svg}<span>{i}</span></div>' for i in range(1, 16))
s3_body = f"""
<style>
  .s3-wrap {{ padding: 52px 54px 118px 54px; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }}
  .s3-head {{ text-align: center; }}
  .s3-kicker {{ display: inline-block; background: #7EC499; color: #311832; border-radius: 999px; padding: 8px 24px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 24px; margin-bottom: 10px; }}
  .s3-h1 {{ font-size: 58px; font-weight: 700; color: #FEFDF9; line-height: 1.06; }}
  .s3-mid {{ width: 100%; display: flex; align-items: center; gap: 24px; }}
  .s3-monster {{ width: 345px; flex-shrink: 0; background: #FEFDF9; border: 6px solid #7EC499; border-radius: 34px; padding: 10px; box-shadow: 0 12px 0 #19091A; }}
  .s3-monster img {{ width: 100%; display: block; border-radius: 22px; }}
  .s3-grid {{ flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 11px; background: rgba(254,253,249,0.08); border: 4px solid rgba(252,235,209,0.28); border-radius: 30px; padding: 16px; }}
  .s3-sp {{ background: rgba(49,24,50,0.75); border: 3px solid rgba(254,253,249,0.25); border-radius: 16px; padding: 8px 6px 6px 6px; display: flex; flex-direction: column; align-items: center; }}
  .s3-sp span {{ font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 20px; color: #FCEBD1; margin-top: 2px; }}
  .s3-stat-box {{ width: 100%; background: #E75B62; border: 6px solid #FEFDF9; border-radius: 30px; padding: 22px 28px; text-align: center; box-shadow: 0 10px 0 #19091A; }}
  .s3-stat-big {{ font-size: 50px; font-weight: 700; color: #FEFDF9; line-height: 1.1; }}
  .s3-stat-big span {{ color: #FCEBD1; }}
  .s3-note {{ font-family: 'Plus Jakarta Sans', sans-serif; font-size: 23px; font-weight: 600; color: rgba(254,253,249,0.85); text-align: center; }}
</style>
<div class="s3-wrap">
  <div class="s3-head">
    <div class="s3-kicker">HITUNG BARENG SI KECIL!</div>
    <h1 class="s3-h1">1 Gelas Boba Milk Tea (Normal)</h1>
  </div>
  <div class="s3-mid">
    <div class="s3-monster"><img src="{SHEET_REVEAL}" /></div>
    <div class="s3-grid">{spoons_grid}</div>
  </div>
  <div class="s3-stat-box"><div class="s3-stat-big">±35–60 gram gula ≈ <span>9–15 sendok teh!</span></div></div>
  <div class="s3-note">Ukuran reguler–large (±450–600 ml) · Ilustrasi umum (1 sdt ≈ 4 gram gula pasir).</div>
</div>
"""
render_html("slide-03", slide_shell("background: radial-gradient(circle at 50% 40%, #582F5A 0%, #311832 72%);", s3_body, footer_dark=True, slide_num=3), 1080, 1350, OUT_CAR / "slide-03.png")

# Slide 04 — "Seram di Hasil" & Batas Harian Anak
s4_body = f"""
<style>
  .s4-wrap {{ padding: 52px 56px 118px 56px; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }}
  .s4-kicker {{ display: inline-block; background: #E75B62; color: #FEFDF9; border: 4px solid #311832; border-radius: 999px; padding: 8px 24px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 24px; margin-bottom: 10px; }}
  .s4-h1 {{ font-size: 56px; font-weight: 700; color: #311832; line-height: 1.08; }}
  .s4-chart {{ background: #FFFFFF; border: 5px solid #311832; border-radius: 32px; padding: 28px 30px; box-shadow: 0 10px 0 #311832; display: flex; flex-direction: column; gap: 22px; }}
  .s4-row-top {{ display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }}
  .s4-label {{ font-size: 29px; font-weight: 700; color: #311832; }}
  .s4-val {{ font-family: 'Plus Jakarta Sans', sans-serif; font-size: 25px; font-weight: 800; color: #6D4467; }}
  .s4-track {{ width: 100%; height: 42px; background: #F3ECEF; border: 4px solid #311832; border-radius: 14px; overflow: hidden; }}
  .s4-bar {{ height: 100%; border-right: 4px solid #311832; }}
  .s4-bar.safe {{ background: repeating-linear-gradient(-45deg, #7EC499, #7EC499 14px, #68B486 14px, #68B486 28px); }}
  .s4-bar.danger {{ background: repeating-linear-gradient(45deg, #E75B62, #E75B62 14px, #CE464D 14px, #CE464D 28px); border-right: none; }}
  .s4-badge-2x {{ display: inline-block; background: #E75B62; color: #FEFDF9; padding: 4px 14px; border-radius: 10px; font-size: 21px; margin-left: 8px; }}
  .s4-effects {{ display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }}
  .s4-eff {{ background: #FCEBD1; border: 5px solid #311832; border-radius: 26px; padding: 22px 24px; box-shadow: 0 8px 0 #311832; }}
  .s4-eff h3 {{ font-size: 29px; font-weight: 700; color: #311832; margin-bottom: 8px; }}
  .s4-eff p {{ font-family: 'Plus Jakarta Sans', sans-serif; font-size: 23px; font-weight: 600; color: #4A314C; line-height: 1.35; }}
  .s4-cite {{ font-family: 'Plus Jakarta Sans', sans-serif; font-size: 21px; font-weight: 600; color: #6D4467; text-align: center; }}
</style>
<div class="s4-wrap">
  <div>
    <div class="s4-kicker">MANIS DI LIDAH, SERAM DI HASIL</div>
    <h1 class="s4-h1">Bandingkan dengan Batas Harian Anak</h1>
  </div>
  <div class="s4-chart">
    <div>
      <div class="s4-row-top"><span class="s4-label">Jatah Anak 2–6 Thn (WHO)</span><span class="s4-val">4–6 sdt (±19–25 g / hari)</span></div>
      <div class="s4-track"><div class="s4-bar safe" style="width: 36%;"></div></div>
    </div>
    <div>
      <div class="s4-row-top"><span class="s4-label">Jatah Anak 7–10 Thn (WHO)</span><span class="s4-val">6–7 sdt (±24–30 g / hari)</span></div>
      <div class="s4-track"><div class="s4-bar safe" style="width: 46%;"></div></div>
    </div>
    <div>
      <div class="s4-row-top"><span class="s4-label" style="color:#B93840;">1 Gelas Si Boba <span class="s4-badge-2x">2× LIPAT LEBIH!</span></span><span class="s4-val" style="color:#B93840;">9–15 sdt (±35–60 g)</span></div>
      <div class="s4-track"><div class="s4-bar danger" style="width: 97%;"></div></div>
    </div>
  </div>
  <div class="s4-effects">
    <div class="s4-eff"><h3>🦷 Sirup Lengket di Gigi</h3><p>Gula &amp; tekstur kenyal menempel lebih lama → memicu asam pengikis enamel gigi.</p></div>
    <div class="s4-eff" style="background:#F6DCDC;"><h3>🫧 Kalori Kosong</h3><p>Habis cepat sambil mengunyah, tapi tidak memberi kenyang tahan lama seperti makanan berserat.</p></div>
  </div>
  <div class="s4-cite">Acuan umum WHO (anak) &amp; Kemenkes RI (dewasa maks. 50 g / 4 sdm per hari).</div>
</div>
"""
render_html("slide-04", slide_shell("background: #FEFDF9;", s4_body, footer_dark=False, slide_num=4), 1080, 1350, OUT_CAR / "slide-04.png")

# Slide 05 — Tukar Pintar Tanpa Rasa Bersalah (Two-Column Proven Layout)
s5_body = f"""
<style>
  .s5-wrap {{ padding: 48px 54px 118px 54px; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }}
  .s5-kicker {{ display: inline-block; background: #7EC499; color: #311832; border: 4px solid #311832; border-radius: 999px; padding: 8px 24px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 24px; margin-bottom: 10px; }}
  .s5-h1 {{ font-size: 56px; font-weight: 700; color: #311832; line-height: 1.06; }}
  .s5-mid {{ display: grid; grid-template-columns: 455px 1fr; gap: 24px; align-items: stretch; height: 480px; }}
  .s5-art {{ border: 5px solid #311832; border-radius: 32px; overflow: hidden; box-shadow: 0 10px 0 #311832; background: #F4FBF6; }}
  .s5-art img {{ width: 100%; height: 100%; object-fit: cover; object-position: 50% 47%; transform: scale(1.06); }}
  .s5-quote {{ background: #FCEBD1; border: 6px solid #311832; border-radius: 32px; box-shadow: 0 10px 0 #311832; padding: 28px 26px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 14px; }}
  .s5-quote-lbl {{ display: inline-block; background: #311832; color: #FCEBD1; padding: 8px 20px; border-radius: 999px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 20px; text-transform: uppercase; letter-spacing: 0.06em; }}
  .s5-quote-txt {{ font-size: 40px; font-weight: 700; color: #311832; line-height: 1.16; }}
  .s5-quote-txt span {{ color: #B93840; }}
  .s5-quote-sub {{ font-family: 'Plus Jakarta Sans', sans-serif; font-size: 22px; font-weight: 700; color: #6D4467; }}
  .s5-tips {{ display: flex; flex-direction: column; gap: 12px; }}
  .s5-tip {{ background: #FFFFFF; border: 4px solid #311832; border-radius: 20px; padding: 15px 22px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 24px; font-weight: 700; color: #311832; box-shadow: 0 5px 0 #311832; display: flex; justify-content: space-between; align-items: center; }}
  .s5-tip b.bad {{ color: #B93840; }}
  .s5-tip b.mid {{ color: #B46A22; }}
  .s5-tip b.good {{ color: #2D7A4D; }}
</style>
<div class="s5-wrap">
  <div>
    <div class="s5-kicker">TUKAR PINTAR TANPA RASA BERSALAH</div>
    <h1 class="s5-h1">Tetap Boleh Sesekali!<br/>Pakai Jurus Ini:</h1>
  </div>
  <div class="s5-mid">
    <div class="s5-art"><img src="{SHOT_09}" /></div>
    <div class="s5-quote">
      <div class="s5-quote-lbl">Kalimat Sakti Si Kecil</div>
      <div class="s5-quote-txt">“<span>25% sugar</span>, tanpa sirup dinding gelas, porsi kecil—atau <span>bagi berdua</span>, ya!”</div>
      <div class="s5-quote-sub">Mutiara nakalnya langsung kabur! 💚</div>
    </div>
  </div>
  <div class="s5-tips">
    <div class="s5-tip"><span>🧋 Manis Normal + Boba</span><b class="bad">9–15 sdt</b></div>
    <div class="s5-tip"><span>✨ Less Sugar (25–50%)</span><b class="mid">4,5–7,5 sdt (hemat separuh!)</b></div>
    <div class="s5-tip"><span>💚 Teh Susu Tawar / Bagi Berdua</span><b class="good">1–2,5 sdt (Monster Kalah!)</b></div>
  </div>
</div>
"""
render_html("slide-05", slide_shell("background: linear-gradient(180deg, #EAF7EF 0%, #FEFDF9 65%);", s5_body, footer_dark=False, slide_num=5), 1080, 1350, OUT_CAR / "slide-05.png")

# Slide 06 — CTA, Ep 03 Si Aren Tease & Verbatim Disclaimer
s6_body = f"""
<style>
  .s6-aren {{ position: absolute; right: -10px; bottom: 130px; width: 470px; height: 640px; object-fit: cover; object-position: 85% 48%; border-radius: 36px; opacity: 0.96; mask-image: linear-gradient(90deg, transparent 0%, black 22%); -webkit-mask-image: linear-gradient(90deg, transparent 0%, black 22%); }}
  .s6-wrap {{ position: relative; z-index: 10; padding: 52px 56px 118px 56px; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }}
  .s6-logo-row {{ display: flex; justify-content: center; }}
  .s6-logo-row img {{ width: 380px; height: auto; border-radius: 28px; }}
  .s6-main {{ max-width: 660px; display: flex; flex-direction: column; gap: 22px; }}
  .s6-h1 {{ font-size: 62px; font-weight: 700; color: #FEFDF9; line-height: 1.06; }}
  .s6-h1 span {{ color: #7EC499; }}
  .s6-card {{ background: rgba(254,253,249,0.1); border: 4px solid rgba(252,235,209,0.3); border-radius: 26px; padding: 22px 26px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 26px; font-weight: 600; color: #FCEBD1; line-height: 1.4; }}
  .s6-card strong {{ color: #FEFDF9; }}
  .s6-tease {{ display: inline-block; align-self: flex-start; background: #7EC499; color: #311832; border: 4px solid #FEFDF9; border-radius: 999px; padding: 10px 26px; font-size: 27px; font-weight: 700; }}
  .s6-disc {{ background: rgba(23, 8, 24, 0.72); border: 2px solid rgba(254,253,249,0.2); border-radius: 18px; padding: 16px 20px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 18px; font-weight: 500; color: rgba(254,253,249,0.82); line-height: 1.38; }}
</style>
<img class="s6-aren" src="{SHOT_10}" />
<div class="s6-wrap">
  <div class="s6-logo-row"><img src="{LOGO_DARK}" /></div>
  <div class="s6-main">
    <h1 class="s6-h1">Simpan &amp; Kirim ke<br/><span>Grup Keluarga! 💚</span></h1>
    <div class="s6-card">🎬 <strong>Tonton animasi 55 detiknya</strong> di YouTube Shorts <strong>@sugarismonster</strong> &amp; cek kalkulator sendok gula Si Boba di <strong>sugarismonster.my.id</strong>!</div>
    <div class="s6-card">👇 <strong>Komen di bawah:</strong> Biasanya pesan level gula berapa persen? Usulin juga Monster minuman manis berikutnya!</div>
    <div class="s6-tease">😇 EP 03: SI AREN — ALAMI = BEBAS?!</div>
  </div>
  <div class="s6-disc">Catatan: Konten ini dibuat murni untuk edukasi keluarga mengenai gula tersembunyi dan tidak merujuk pada merek, perusahaan, atau institusi tertentu. Takaran gula tiap minuman dapat berbeda-beda; informasi ini mengacu pada panduan gizi umum dan bukan pengganti saran medis atau ahli gizi.</div>
</div>
"""
render_html("slide-06", slide_shell("background: #311832;", s6_body, footer_dark=True, slide_num=6), 1080, 1350, OUT_CAR / "slide-06.png")
print("ALL EP 02 THUMBNAIL + 6 CAROUSEL SLIDES EXPORTED!")
