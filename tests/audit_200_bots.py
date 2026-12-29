#!/usr/bin/env python3
"""
Audit Evaluasi Brutal 200 Bot User v2 (Brutal Edition) untuk proyek labkit.
Memeriksa aksesibilitas, subpath PWA, tautan rusak internal, kepatuhan komponen,
performa, keamanan CSP/JS, dan duplikasi kode pada site/public/.
"""
import json
import re
from pathlib import Path

ROOT = Path.home() / "labkit"
SITE = ROOT / "site"
PUBLIC = SITE / "public"
JS_DIR = SITE / "static" / "js"
TPL_DIR = SITE / "templates"
CONFIG = SITE / "config.toml"

ROUTES = [
    "/",
    "/tentang/",
    "/guru/generator-rpp-kka-mode-ganda/",
    "/guru/pembuat-lkpd-rubrik-pbl/",
    "/guru/one-click-layout-rpp-rapi/",
    "/guru/generator-soal-troubleshooting-anti-contek/",
    "/simulator/visual-subnetting-ipv4/",
    "/simulator/logic-gate-lab/",
    "/simulator/ai-classification-bias-lab/",
    "/file-lab/lab-troubleshooting-jaringan-dasar/",
    "/file-lab/starter-kit-linux-mikrotik-ram-4gb/",
    "/file-lab/kit-kartu-unplugged-coding-a4/",
]

def route_to_file(route: str) -> Path:
    if route == "/":
        return PUBLIC / "index.html"
    return PUBLIC / route.strip("/") / "index.html"

def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="ignore") if path.exists() else ""

def main():
    if not PUBLIC.exists():
        print("[ERR] Folder site/public belum ada. Jalankan ~/labkit/scripts/build.sh terlebih dahulu.")
        return

    print("[INFO] Memulai Audit Brutal 200 Bot User v2 pada:", PUBLIC)
    findings = []

    # --- KLASTER 1: 50 Bot Guru Non-IT (SD-SMA) ---
    score_guru = 100
    cfg = read_text(CONFIG)
    if re.search(r'youtube_channel\s*=\s*""', cfg):
        score_guru -= 12
        findings.append("[WARN] [Guru Non-IT] youtube_channel di site/config.toml masih kosong.")
    if re.search(r'feedback_url\s*=\s*""', cfg):
        score_guru -= 8
        findings.append("[WARN] [Guru Non-IT] feedback_url di site/config.toml masih kosong.")
    unplugged_html = read_text(route_to_file("/file-lab/kit-kartu-unplugged-coding-a4/"))
    if "data-labkit-print" not in unplugged_html:
        score_guru -= 8
        findings.append("[WARN] [Guru Non-IT] Halaman Unplugged A4 belum punya tombol Cetak A4 (data-labkit-print).")

    # --- KLASTER 2: 50 Bot Siswa SMK TJKT ---
    score_siswa = 100
    missing_routes = [r for r in ROUTES if not route_to_file(r).exists()]
    if missing_routes:
        score_siswa -= len(missing_routes) * 10
        findings.append(f"[ERR]  [Siswa SMK] {len(missing_routes)} rute belum terbangun: {', '.join(missing_routes)}")
    trb_html = read_text(route_to_file("/file-lab/lab-troubleshooting-jaringan-dasar/"))
    if "releases/download" not in trb_html:
        score_siswa -= 15
        findings.append("[WARN] [Siswa SMK] Tautan unduh .pkt dari GitHub Releases belum terpasang.")

    # --- KLASTER 3: 40 Bot Guru TKJ & Praktisi Lab ---
    score_tkj = 100
    sk_html = read_text(route_to_file("/file-lab/starter-kit-linux-mikrotik-ram-4gb/"))
    if "data-labkit-copy" not in sk_html:
        score_tkj -= 10
        findings.append("[WARN] [Praktisi Lab] Halaman Starter Kit belum memakai helper data-labkit-copy.")
    if "apt update && sudo apt upgrade -y" in sk_html:
        score_tkj -= 8
        findings.append("[WARN] [Praktisi Lab] Skrip Linux masih menjalankan 'apt upgrade -y' langsung.")
    rpp_layout_html = read_text(route_to_file("/guru/one-click-layout-rpp-rapi/"))
    if "data-labkit-copy" not in rpp_layout_html:
        score_tkj -= 6
        findings.append("[WARN] [Praktisi Lab] Halaman One-Click Layout RPP belum punya tombol Salin Kode.")

    # --- KLASTER 4: 30 Bot Kondisi Ekstrem (RAM 4GB / Offline PWA / Aksesibilitas) ---
    score_ext = 100
    heavy_pages = []
    img_no_alt = 0
    for r in ROUTES:
        f = route_to_file(r)
        if not f.exists():
            continue
        if f.stat().st_size > 35 * 1024:
            heavy_pages.append((r, f.stat().st_size // 1024))
        html = read_text(f)
        for img in re.findall(r'<img\b[^>]*>', html, flags=re.IGNORECASE):
            if "alt=" not in img.lower():
                img_no_alt += 1
    if heavy_pages:
        score_ext -= len(heavy_pages) * 5
        for r, kb in heavy_pages:
            findings.append(f"[WARN] [Kondisi Ekstrem] Ukuran HTML {r} = {kb} KB (>35 KB).")
    if img_no_alt:
        score_ext -= img_no_alt * 5
        findings.append(f"[ERR]  [Aksesibilitas] {img_no_alt} tag <img> tanpa atribut alt.")

    # Cek manifest.json untuk subpath GitHub Pages
    manifest_path = PUBLIC / "manifest.json"
    if manifest_path.exists():
        try:
            m = json.loads(read_text(manifest_path))
            if m.get("start_url") == "/":
                score_ext -= 10
                findings.append("[WARN] [PWA Subpath] manifest.json memakai start_url '/' (bukan './' atau '/labkit/').")
        except json.JSONDecodeError:
            score_ext -= 10
            findings.append("[ERR]  [PWA] manifest.json bukan JSON yang valid.")
    else:
        score_ext -= 15
        findings.append("[ERR]  [PWA] manifest.json tidak ditemukan di site/public/.")

    sw_text = read_text(PUBLIC / "sw.js")
    if not sw_text:
        score_ext -= 20
        findings.append("[ERR]  [PWA] sw.js tidak ditemukan di site/public/.")

    # --- KLASTER 5: 30 Bot Security Auditor & Maintainability ---
    score_sec = 100
    dangerous_js = []
    for js_file in sorted(JS_DIR.glob("*.js")):
        code = read_text(js_file)
        for pat in ("innerHTML", "outerHTML", "document.write(", "eval(", "new Function("):
            if pat in code:
                dangerous_js.append((js_file.name, pat))
    if dangerous_js:
        score_sec -= len(dangerous_js) * 20
        for name, pat in dangerous_js:
            findings.append(f"[ERR]  [Security] Ditemukan pola berbahaya '{pat}' di {name}.")

    base_html = read_text(TPL_DIR / "base.html")
    if "Content-Security-Policy" not in base_html:
        score_sec -= 20
        findings.append("[ERR]  [Security] Meta Content-Security-Policy tidak ditemukan di base.html.")
    if "labkit-ui.js" not in base_html:
        score_sec -= 5
        findings.append("[WARN] [Maintainability] Helper labkit-ui.js belum ditautkan di base.html.")

    clipboard_dup = sum(
        1 for js_file in JS_DIR.glob("*.js")
        if js_file.name != "labkit-ui.js" and "navigator.clipboard" in read_text(js_file)
    )
    if clipboard_dup > 0:
        score_sec -= 3
        findings.append(f"[INFO] [Maintainability] Masih ada {clipboard_dup} file JS lama memakai navigator.clipboard langsung (selain labkit-ui.js).")

    # --- RINGKASAN ---
    scores = [score_guru, score_siswa, score_tkj, score_ext, score_sec]
    avg = round(sum(scores) / len(scores), 1)

    print("\n--- SKOR PER KLASTER (200 BOT USER v2) ---")
    print(f"[INFO] 50 Bot Guru Non-IT      : {max(score_guru, 0)} / 100")
    print(f"[INFO] 50 Bot Siswa SMK TJKT   : {max(score_siswa, 0)} / 100")
    print(f"[INFO] 40 Bot Praktisi Lab TKJ : {max(score_tkj, 0)} / 100")
    print(f"[INFO] 30 Bot Kondisi Ekstrem  : {max(score_ext, 0)} / 100")
    print(f"[INFO] 30 Bot Security Auditor : {max(score_sec, 0)} / 100")
    print(f"[OK]   Skor Rata-Rata Gabungan : {avg} / 100")

    print(f"\n--- TEMUAN ({len(findings)} item) ---")
    for item in findings:
        print(item)
    if not findings:
        print("[OK] Tidak ada temuan. Semua gerbang audit lolos.")

if __name__ == "__main__":
    main()
