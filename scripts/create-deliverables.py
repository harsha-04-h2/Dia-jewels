"""Package portable source and verified public images into delivery archives."""
import json
import pathlib
import re
import zipfile
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUTPUT = ROOT.parent / 'aigiri-delivery'
VISUALS = ROOT / 'public' / 'visual-assets'


def verified_assets():
    records = json.loads((VISUALS / 'manifest.json').read_text())
    registry = (ROOT / 'lib/assets.ts').read_text()
    match = re.search(r'const assetNames = \[(.*?)\] as const', registry, re.S)
    if not match:
        raise RuntimeError('The source asset registry is missing its explicit filename list')
    names = re.findall(r'"([^"\n]+)"', match.group(1))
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
    with zipfile.ZipFile(target, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=7) as archive:
        for path in sorted(ROOT.rglob('*')):
            relative = path.relative_to(ROOT)
            if not path.is_file() or any(part in excluded for part in relative.parts):
                continue
            if path.name.startswith('.env') or path.name.endswith('.tsbuildinfo'):
                continue
            name = 'dia-jewels/' + relative.as_posix()
            archive.write(path, name)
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
