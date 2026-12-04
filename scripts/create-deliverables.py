"""Package portable source plus all final verified visual assets.

The managed Preview retains the authoritative managed asset URLs. The source
archive maps those same originals to bundled public files for independent use.
No credentials, dependency folders, build caches or failed placeholders ship.
"""
import json
import pathlib
import re
import zipfile
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUTPUT = ROOT.parent / 'aigiri-delivery'
VISUALS = OUTPUT / 'visual-assets'


def verified_assets():
    records = json.loads((VISUALS / 'manifest.json').read_text())
    registry = (ROOT / 'lib/assets.ts').read_text()
    names = []
    for _, keys in re.findall(r"batch\('([^']+)', \[([^\]]+)\]\)", registry):
        names.extend(re.findall(r"'([^']+)'", keys))
    if {item['name'] for item in records} != set(names):
        raise RuntimeError('The visual manifest does not match the active asset registry')
    for item in records:
        if 'error' in item:
            raise RuntimeError('Unfinished photograph: ' + item['name'])
        with Image.open(VISUALS / item['file']) as photo:
            photo.verify()
    return records


def make_source_archive(records):
    target = OUTPUT / 'dia-jewels-source.zip'
    excluded = {'.git', 'node_modules', '.next', 'out', '.turbo', 'coverage', '__pycache__'}
    local_registry = 'export const assets: Record<string, string> = {\n' + ''.join(
        f"  {json.dumps(item['name'])}: {json.dumps('/visual-assets/' + item['file'])},\n"
        for item in records) + '};\n'
    with zipfile.ZipFile(target, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=7) as archive:
        for path in sorted(ROOT.rglob('*')):
            relative = path.relative_to(ROOT)
            if not path.is_file() or any(part in excluded for part in relative.parts):
                continue
            if path.name.startswith('.env') or path.name.endswith('.tsbuildinfo'):
                continue
            name = 'dia-jewels/' + relative.as_posix()
            if relative.as_posix() == 'lib/assets.ts':
                archive.writestr(name, local_registry)
            else:
                archive.write(path, name)
        for item in records:
            archive.write(VISUALS / item['file'], 'dia-jewels/public/visual-assets/' + item['file'])
        for special in ['README.md', 'manifest.json']:
            archive.write(VISUALS / special, 'dia-jewels/public/visual-assets/' + special)
    return target


def make_assets_archive(records):
    target = OUTPUT / 'dia-jewels-visual-assets.zip'
    with zipfile.ZipFile(target, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=5) as archive:
        for item in records:
            archive.write(VISUALS / item['file'], 'visual-assets/' + item['file'])
        for special in ['README.md', 'manifest.json']:
            archive.write(VISUALS / special, 'visual-assets/' + special)
    return target


if __name__ == '__main__':
    records = verified_assets()
    source = make_source_archive(records)
    visuals = make_assets_archive(records)
    print(f'Source archive: {source} ({source.stat().st_size} bytes, bundled local photographs)')
    print(f'Visual archive: {visuals} ({len(records)} verified WebP assets, {visuals.stat().st_size} bytes)')
