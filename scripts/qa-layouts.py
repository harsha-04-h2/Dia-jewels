"""Targeted visual-runtime checks at the requested responsive sizes."""
import os, json, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
BASE = os.environ.get('AIGIRI_TEST_URL', 'http://127.0.0.1:3000')
errors, results = [], []
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    context = browser.new_context(reduced_motion='no-preference')
    page = context.new_page()
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda message: errors.append(message.text) if message.type == 'error' else None)
    for width, height in [(1440, 900), (768, 1024), (390, 844)]:
        page.set_viewport_size({'width': width, 'height': height})
        for route in ['/', '/collections/all/', '/products/eternelle-round-solitaire-ring/']:
            page.goto(BASE + route, wait_until='networkidle')
            page.wait_for_timeout(1700)
            # Trigger lazy photo loading, including the image sequence and footers.
            height_total = page.evaluate('document.documentElement.scrollHeight')
            for position in range(0, height_total, 700):
                page.evaluate('(y)=>window.scrollTo(0,y)', position)
                page.wait_for_timeout(50)
            page.evaluate('window.scrollTo(0,0)')
            page.wait_for_timeout(200)
            outcome = page.evaluate('''()=>({
                fits: document.documentElement.scrollWidth <= innerWidth,
                brokenPhotos: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src),
                imageAltLabels: [...document.images].every(i => i.hasAttribute('alt')),
                mainLandmark: document.querySelectorAll('main').length === 1,
                heroVisible: !document.querySelector('.hero-image') || parseFloat(getComputedStyle(document.querySelector('.hero-image')).opacity) > .99
            })''')
            results.append({'viewport': [width, height], 'route': route, **outcome})
    context.close()
    browser.close()
summary = {'results': results, 'runtimeErrors': errors}
(ROOT / 'layout-verification.json').write_text(json.dumps(summary, indent=2) + '\n')
print(json.dumps(summary, indent=2))
assert not errors, f'{len(errors)} browser runtime errors'
assert all(r['fits'] and not r['brokenPhotos'] and r['imageAltLabels'] and r['mainLandmark'] and r['heroVisible'] for r in results)
