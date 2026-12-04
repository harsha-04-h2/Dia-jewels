"""Verify built page links and generated photograph references, without external writes."""
import json
import pathlib
import urllib.parse
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / 'out'
VISUALS = ROOT / 'public' / 'visual-assets'

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.links, self.images, self.ids = [], [], set()
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'): self.ids.add(attrs['id'])
        if tag == 'a' and attrs.get('href'): self.links.append(attrs['href'])
        if tag == 'img' and attrs.get('src'): self.images.append(attrs['src'])

pages = {}
for file in OUT.rglob('*.html'):
    if '_next' in file.parts or file.name == '404.html': continue
    relative = file.relative_to(OUT)
    route = '/' + str(relative.with_suffix(''))
    if route.endswith('/index'): route = route[:-5]
    route = '/' if route in ('/index', '') else route.rstrip('/') + '/'
    if route.startswith('/_not-found') or route == '/404/': continue
    pages[route] = Page(file.read_text())

manifest = json.loads((VISUALS / 'manifest.json').read_text())
verified_images = {'/visual-assets/' + item['file'] for item in manifest
                   if 'error' not in item and (VISUALS / item['file']).is_file()}
failures, link_count, image_count = [], 0, 0
for route, page in pages.items():
    for href in page.links:
        parsed = urllib.parse.urlsplit(urllib.parse.urljoin(route, href))
        if parsed.scheme or parsed.netloc: continue
        target = (parsed.path.rstrip('/') + '/') if parsed.path else route
        link_count += 1
        if target not in pages:
            failures.append(f'{route}: missing route {href}')
        elif parsed.fragment and urllib.parse.unquote(parsed.fragment) not in pages[target].ids:
            failures.append(f'{route}: missing anchor {href}')
    for src in page.images:
        if src.startswith('/visual-assets/'):
            image_count += 1
            if src not in verified_images: failures.append(f'{route}: unverified photograph {src}')

summary = {'pages': len(pages), 'internalLinksChecked': link_count,
           'imageReferencesChecked': image_count, 'verifiedPhotographs': len(verified_images),
           'failures': sorted(set(failures))}
(ROOT / 'site-verification.json').write_text(json.dumps(summary, indent=2) + '\n')
print(json.dumps(summary, indent=2))
if failures: raise SystemExit(1)
