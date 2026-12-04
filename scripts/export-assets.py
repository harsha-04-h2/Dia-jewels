"""Export generated concept photographs through the project's documented storage API.
Run inside Manus project environment; credentials are never written to the archive.
"""
import concurrent.futures
import json
import os
import re
import pathlib
import urllib.request
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT.parent / 'aigiri-delivery' / 'visual-assets'
OUT.mkdir(parents=True, exist_ok=True)
source = (ROOT / 'lib/assets.ts').read_text()
assets = {}
for batch_id, names in re.findall(r"batch\('([^']+)', \[([^\]]+)\]\)", source):
    for index, name in enumerate(re.findall(r"'([^']+)'", names), 1):
        assets[name] = f'public/async-images/{batch_id}/image-{index}.webp'
base = os.environ['MANUS_API_URL'].rstrip('/')
key = os.environ['MANUS_API_KEY']

def export(item):
    name, path = item
    output = OUT / (name + '.webp')
    if output.exists():
        try:
            with Image.open(output) as image:
                image.verify()
            with Image.open(output) as image:
                dimensions = image.size
            return {'name': name, 'file': output.name, 'source': '/manus-storage/' + path, 'width': dimensions[0], 'height': dimensions[1], 'bytes': output.stat().st_size}
        except Exception:
            pass
    request = urllib.request.Request(base + '/v1/storage/presign/get?path=' + path + '&expires=300', headers={'Authorization': 'Bearer ' + key})
    with urllib.request.urlopen(request, timeout=30) as response:
        body = json.load(response)
    if body.get('error') or not body.get('url'):
        raise RuntimeError(name + ': asset download URL unavailable')
    with urllib.request.urlopen(body['url'], timeout=45) as response:
        image_bytes = response.read()
    output = OUT / (name + '.webp')
    if image_bytes.lstrip().startswith(b'<svg'):
        return {'name': name, 'error': 'Image generation placeholder; not included as a photograph', 'source': '/manus-storage/' + path}
    output.write_bytes(image_bytes)
    with Image.open(output) as image:
        image.verify()
    with Image.open(output) as image:
        dimensions = image.size
    print(f'Exported {name}: {dimensions[0]}x{dimensions[1]}, {len(image_bytes)} bytes', flush=True)
    return {'name': name, 'file': output.name, 'source': '/manus-storage/' + path, 'width': dimensions[0], 'height': dimensions[1], 'bytes': len(image_bytes)}

with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    records = list(pool.map(export, assets.items()))
(OUT / 'manifest.json').write_text(json.dumps(records, indent=2) + '\n')
(OUT / 'failed-assets.json').write_text(json.dumps([item for item in records if 'error' in item], indent=2) + '\n')
(OUT / 'README.md').write_text('# Dia Jewels concept visual assets\n\nOriginal AI-generated photographs created for the Dia Jewels concept storefront. These are not verified photographs of Dia Jewels products, people, artisans or stores. Product styling and specifications are illustrative. All images are provided individually in WebP format; the manifest links every original to its authoritative managed project asset.\n')
print(f'Exported {len(records)} concept photographs to {OUT}', flush=True)
