"""Setzt eine neue Versionsnummer in index.html und alle JS-Importe, damit Browser keine alten Dateien verwenden.
Vor jedem Hochladen ausführen: python werkzeug/version.py"""
import re, time, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
v = time.strftime('%Y%m%d%H%M')
idx = root / 'index.html'
s = idx.read_text(encoding='utf-8')
s = re.sub(r'(src="js/app\.js)(\?v=[0-9]+)?"', rf'\1?v={v}"', s)
s = re.sub(r'(href="css/style\.css)(\?v=[0-9]+)?"', rf'\1?v={v}"', s)
idx.write_text(s, encoding='utf-8')
for f in (root / 'js').glob('*.js'):
    t = f.read_text(encoding='utf-8')
    t2 = re.sub(r"(from '\./[a-z]+\.js)(\?v=[0-9]+)?'", rf"\1?v={v}'", t)
    if t2 != t: f.write_text(t2, encoding='utf-8')
cfg = root / 'js' / 'config.js'
c = cfg.read_text(encoding='utf-8')
c = re.sub(r"export const VERSION = '[0-9]*';\n?", '', c) + f"export const VERSION = '{v}';\n"
cfg.write_text(c, encoding='utf-8')
print('Version', v)
