#!/usr/bin/env python3
"""Slike infografika za dijeljenje (webp, 1250 px) iz izgrađene stranice.
Pokretanje: npm run build && python3 scripts/infografike-slike.py [kljuc …]   (treba: pip install playwright pillow)
JPG kopije za Pinterest i mobitel nastaju same pri sljedećem buildu."""
import glob, io, re, subprocess, sys, functools, threading, http.server, socketserver, urllib.parse
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

korijen = Path(__file__).resolve().parent.parent
kljucevi = sys.argv[1:] or [Path(f).stem[len('infografika-'):] for f in sorted(glob.glob(str(korijen / 'public/images/articles/infografika-*.webp')))]

class Tihi(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

socketserver.ThreadingTCPServer.daemon_threads = True
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Tihi, directory=str(korijen / 'dist')))
threading.Thread(target=srv.serve_forever, daemon=True).start()
baza = f'http://127.0.0.1:{srv.server_address[1]}/'

# na kojoj je izgrađenoj stranici koja infografika (atribut data-ig na <figure>)
gdje = {}
for f in glob.glob(str(korijen / 'dist/**/index.html'), recursive=True):
    for k in re.findall(r'data-ig="([^"]+)"', Path(f).read_text(encoding='utf-8')):
        gdje.setdefault(k, Path(f).relative_to(korijen / 'dist').parent.as_posix())

with sync_playwright() as p:
    br = p.chromium.launch(executable_path=__import__('os').environ.get('CHROME_PATH') or None)
    pg = br.new_page(viewport={'width': 1200, 'height': 900}, device_scale_factor=1250 / 760)
    pg.route('**/*googletagmanager*', lambda r: r.abort())
    for k in kljucevi:
        put = gdje[k]
        pg.goto(baza + urllib.parse.quote(put) + '/', wait_until='load')
        pg.add_style_tag(content='body>*:not(#ig-snimka){display:none!important}#ig-snimka{width:760px;background:#fff}#ig-snimka .ig-anim{display:none!important}#ig-snimka .ig-stat{display:grid!important}#ig-snimka .ig{margin:0!important;border-radius:0;border:0;padding:32px 36px 24px}')
        pg.evaluate('''k => { const f = document.querySelector(`figure[data-ig="${k}"]`); const o = document.createElement('div');
          o.id = 'ig-snimka'; const a = document.createElement('div'); a.id = 'article-body'; a.appendChild(f.cloneNode(true)); f.remove(); o.appendChild(a); document.body.appendChild(o); }''', k)
        pg.evaluate('document.fonts.ready')
        png = pg.locator('#ig-snimka').screenshot()
        im = Image.open(io.BytesIO(png)).convert('RGB')
        im.save(korijen / f'public/images/articles/infografika-{k}.webp', quality=84, method=6)
        print(k, im.size)
    br.close()
srv.shutdown()
