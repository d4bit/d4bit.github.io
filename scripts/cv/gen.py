# Genera los PDF del CV a partir de src/assets/cv.yaml (inglés) y src/assets/cv.es.yaml (español).
# Instalación, con Python 3.12: pip install "rendercv[full]==2.2" "rendercv-fonts==0.4.0" "typst==0.12.*"
# Uso: python scripts/cv/gen.py src/assets/cv.yaml src/assets/cv.pdf
import sys, pathlib, tempfile, subprocess, shutil
import ruamel.yaml
src, dst = map(pathlib.Path, sys.argv[1:3])
y = ruamel.yaml.YAML(); y.width = 10**6; d = y.load(src)
h = d['design']['header']
for k in ('small_caps_for_name', 'use_urls_as_placeholders_for_connections', 'make_connections_links'): h.pop(k, None)
d['design']['highlights'].pop('nested_bullet', None); d['rendercv_settings'].pop('sort_entries', None)
t = pathlib.Path(tempfile.mkdtemp()); y.dump(d, t / 'cv.yaml')
r = subprocess.run([str(pathlib.Path(sys.executable).parent / 'rendercv'), 'render', 'cv.yaml', '-nohtml', '-nomd', '-nopng'], cwd=t, capture_output=True, text=True)
p = list((t / 'rendercv_output').glob('*.pdf')) if (t / 'rendercv_output').exists() else []
if not p: sys.exit(r.stdout[-3000:] + r.stderr[-2000:])
shutil.copy(p[0], dst); print('ok', dst, dst.stat().st_size)
