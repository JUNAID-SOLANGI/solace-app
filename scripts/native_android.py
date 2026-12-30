"""Puts Solace's own Android code, widgets, icons and settings into the Capacitor project. Safe to re-run."""
import pathlib, shutil
from PIL import Image, ImageDraw
root = pathlib.Path(__file__).resolve().parent.parent
src, app = root/'native/android', root/'android/app/src/main'
shutil.copytree(src/'java', app/'java/com/junaidsolangi/solace', dirs_exist_ok=True)
shutil.copytree(src/'res', app/'res', dirs_exist_ok=True)
shutil.copy(src/'AndroidManifest.xml', app/'AndroidManifest.xml')
for p in app.glob('res/drawable*/splash.png'): p.unlink()
for p in [app/'res/drawable-v24/ic_launcher_foreground.xml', app/'res/values/ic_launcher_background.xml', app/'res/layout/activity_main.xml']:
    if p.name != 'activity_main.xml': p.unlink(missing_ok=True)
icon = Image.open(root/'native/icon.png').convert('RGB')
for d, k in dict(mdpi=1, hdpi=1.5, xhdpi=2, xxhdpi=3, xxxhdpi=4).items():
    m = app/f'res/mipmap-{d}'; m.mkdir(exist_ok=True)
    legacy = icon.resize((int(48*k),)*2, Image.LANCZOS)
    legacy.save(m/'ic_launcher.png')
    mask = Image.new('L', legacy.size, 0); ImageDraw.Draw(mask).ellipse((0, 0, *legacy.size), fill=255)
    r = legacy.convert('RGBA'); r.putalpha(mask); r.save(m/'ic_launcher_round.png')
    icon.resize((int(108*k),)*2, Image.LANCZOS).save(m/'ic_launcher_background.png')
    (m/'ic_launcher_foreground.png').unlink(missing_ok=True)
