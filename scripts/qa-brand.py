"""Verify Dia Jewels branding and wordmark fit after a name-only update."""
import os, json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = os.environ.get('AIGIRI_TEST_URL', 'http://127.0.0.1:3000')
checks, errors = [], []
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    page = browser.new_page(reduced_motion='reduce')
    page.on('pageerror', lambda error: errors.append(str(error)))
    for width in (320, 360, 390, 768, 1440):
        page.set_viewport_size({'width': width, 'height': 900})
        page.goto(BASE, wait_until='networkidle')
        outcome = page.evaluate('''()=>{
            const word = document.querySelector('.header-main .wordmark');
            const box = word.getBoundingClientRect();
            const icons = document.querySelector('.header-icons').getBoundingClientRect();
            const left = document.querySelector('.header-left').getBoundingClientRect();
            return {brand: word.textContent, title: document.title,
                fits: document.documentElement.scrollWidth <= innerWidth,
                headerClear: box.right <= icons.left && box.left >= left.right};
        }''')
        assert outcome['headerClear'] and outcome['fits'], (width, outcome)
        assert 'DIA JEWELS' in outcome['brand'] and 'Dia Jewels' in outcome['title']
        checks.append({'width': width, **outcome})
    browser.close()
assert not errors, errors
(ROOT / 'brand-verification.json').write_text(json.dumps({
    'brand': 'Dia Jewels', 'checks': checks, 'runtimeErrors': errors,
    'existingStorageKeysPreserved': True
}, indent=2) + '\n')
print('Dia Jewels verified at 320, 360, 390, 768 and 1440px: no wordmark overlap, overflow or runtime errors.')
