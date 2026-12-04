"""Functional demo QA; run against the live Preview or a local build.
Uses sample details only, and never processes real payments or external forms.
"""
import os, json, pathlib
from playwright.sync_api import sync_playwright, expect

BASE=os.environ.get('AIGIRI_TEST_URL','http://127.0.0.1:3000')
RESULT=pathlib.Path(__file__).resolve().parents[1]/'QA-results.json'
errors=[]
results=[]

def record(name, fn):
    try:
        fn()
        results.append({'name':name,'passed':True})
        print('PASS '+name,flush=True)
    except Exception as exc:
        results.append({'name':name,'passed':False,'error':str(exc)[:1800]})
        print('FAIL '+name+': '+str(exc)[:500],flush=True)
        raise

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True, executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'))
    context=browser.new_context(viewport={'width':1440,'height':900}, reduced_motion='reduce')
    page=context.new_page()
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
    page.on('requestfailed',lambda r: errors.append(r.url+': '+str(r.failure)) if '_next' in r.url else None)
    page.set_default_timeout(12000)
    try:
        page.goto(BASE,wait_until='networkidle')
        page.evaluate('localStorage.removeItem("aigiri-cart");localStorage.removeItem("aigiri-wishlist")')
        page.reload(wait_until='networkidle')
        def navigation():
            expect(page.locator('.hero h1')).to_contain_text('The Art of')
            page.get_by_role('button',name='Search jewellery').click()
            expect(page.locator('.search-field input')).to_be_visible()
            page.locator('dialog[open] .dialog-close').click()
        record('Hydration and search dialog',navigation)
        def search():
            page.get_by_role('button',name='Search jewellery').click()
            page.get_by_role('textbox',name='Search products').fill('pear')
            expect(page.locator('.panel-product')).to_have_count(4)
            page.locator('dialog[open] .dialog-close').click()
        record('Instant pear product search',search)
        def wishlist():
            page.get_by_role('button',name='Save Éternelle Round Solitaire Ring to wishlist').click()
            expect(page.get_by_role('button',name='Wishlist, 1 pieces')).to_be_visible()
            page.reload(wait_until='networkidle')
            expect(page.get_by_role('button',name='Wishlist, 1 pieces')).to_be_visible()
            page.get_by_role('button',name='Wishlist, 1 pieces').click()
            expect(page.locator('.panel-product')).to_have_count(1)
            page.locator('dialog[open] .dialog-close').click()
        record('Wishlist persistence',wishlist)
        def cart():
            page.get_by_role('button',name='Add Lumière Round Stud Earrings to bag').click()
            page.get_by_role('button',name='Shopping bag, 1 pieces').click()
            expect(page.locator('.cart-item')).to_have_count(1)
            page.get_by_role('button',name='Increase Lumière Round Stud Earrings quantity').click()
            expect(page.locator('.quantity span')).to_have_text('2')
            page.locator('dialog[open] .dialog-close').click()
            page.reload(wait_until='networkidle')
            page.get_by_role('button',name='Shopping bag, 2 pieces').click()
            expect(page.locator('.quantity span')).to_have_text('2')
        record('Bag add, quantity, persistence',cart)
        def checkout():
            page.get_by_role('button',name='Continue to demo checkout').click()
            form=page.locator('.checkout-form')
            form.locator('[name=name]').fill('Demo Customer')
            form.locator('[name=email]').fill('demo@example.test')
            form.locator('[name=address]').fill('1 Demo Street')
            form.locator('[name=city]').fill('Mumbai')
            form.locator('[name=pin]').fill('400001')
            form.get_by_role('checkbox').check()
            form.get_by_role('button',name='Place demo order').click()
            expect(page.locator('dialog[open] .success-state')).to_contain_text('No payment was taken')
            page.locator('dialog[open] .dialog-close').click()
            expect(page.get_by_role('button',name='Shopping bag, 0 pieces')).to_be_visible()
        record('Local simulated checkout and cart clear',checkout)
        def filters():
            page.goto(BASE+'/collections/all/',wait_until='networkidle')
            expect(page.locator('.catalogue-grid .product-card')).to_have_count(16)
            page.get_by_role('button',name='Refine your collection').click()
            page.locator('.filter-options select').nth(1).select_option('under50')
            expect(page.locator('.catalogue-grid .product-card')).to_have_count(2)
            page.get_by_role('button',name='Reset',exact=True).click()
            page.locator('.filter-options select').nth(4).select_option('Pear')
            expect(page.locator('.catalogue-grid .product-card')).to_have_count(3)
            page.get_by_role('button',name='Reset',exact=True).click()
            page.get_by_label('Sort products').select_option('price-asc')
            expect(page.locator('.product-caption h3').first).to_have_text('Noa Bezel Chain Bracelet')
        record('Catalogue category/price/shape filters and sorting',filters)
        def detail():
            page.goto(BASE+'/products/eternelle-round-solitaire-ring/',wait_until='networkidle')
            expect(page.locator('.detail-price')).to_contain_text('₹1,48,000')
            page.get_by_role('button',name='White gold',exact=True).click()
            expect(page.locator('.detail-price')).to_contain_text('₹1,59,840')
            page.locator('.size-selector select').select_option('16')
            page.get_by_role('button',name='Add to bag',exact=True).click()
            expect(page.locator('.cart-item')).to_contain_text('White gold · Size 16')
            page.get_by_role('button',name='Remove Éternelle Round Solitaire Ring from bag').click()
            expect(page.locator('dialog[open] .empty-state')).to_be_visible()
            page.locator('dialog[open] .dialog-close').click()
            page.get_by_role('button',name='View detail photograph').click()
            page.get_by_role('button',name='Zoom product image').click()
            page.get_by_role('button',name='Zoom in',exact=True).click()
            expect(page.locator('.zoom-controls')).to_contain_text('150%')
            page.locator('dialog[open] .dialog-close').click()
        record('Product dynamic metal/size, bag remove, gallery and zoom',detail)
        def bespoke():
            page.goto(BASE+'/#bespoke',wait_until='networkidle')
            form=page.locator('.bespoke-form-panel form')
            form.get_by_label('Jewellery type').select_option(label='Ring')
            form.get_by_label('Metal',exact=True).select_option(label='Yellow gold')
            form.get_by_label('Diamond shape').select_option(label='Round')
            form.get_by_label('Budget').select_option(index=2)
            form.get_by_label('Design preferences').fill('A fine solitaire, inspired by a family memory.')
            form.get_by_label('Name',exact=True).fill('Demo Client')
            form.get_by_label('Email',exact=True).fill('demo@example.test')
            form.get_by_label('Phone').fill('+91 9999999999')
            form.get_by_role('checkbox').check()
            form.get_by_role('button',name='Share your design').click()
            expect(page.locator('.bespoke-form-panel .success-state')).to_contain_text('Your vision is taking shape.')
            page.get_by_role('button',name='Create another design').click()
            expect(page.locator('.bespoke-form-panel form')).to_be_visible()
        record('Bespoke local form and reset',bespoke)
        def appointment():
            page.get_by_role('button',name='Book a Private Appointment',exact=True).click()
            form=page.locator('dialog[open] form')
            form.get_by_label('Name',exact=True).fill('Demo Guest')
            form.get_by_label('Email',exact=True).fill('demo@example.test')
            date=form.get_by_label('Date',exact=True).get_attribute('min')
            form.get_by_label('Date',exact=True).fill(date)
            form.get_by_label('Time',exact=True).select_option(label='11:30')
            form.get_by_label('Visit type').select_option(label='Video')
            form.get_by_role('button',name='Request a time').click()
            expect(page.locator('dialog[open] .success-state')).to_contain_text('A moment, just for you.')
            page.locator('dialog[open] .dialog-close').click()
        record('Appointment future date and time confirmation',appointment)
        def mobile():
            page.set_viewport_size({'width':390,'height':844})
            page.goto(BASE,wait_until='networkidle')
            assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth'), 'Mobile horizontal overflow'
            page.get_by_role('button',name='Open menu').click()
            page.locator('.mobile-nav').get_by_role('button',name='Your account').click()
            expect(page.locator('dialog[open]')).to_contain_text('Your private collection.')
            page.locator('dialog[open] .dialog-close').click()
            expect(page.locator('.signature-chapter-1')).to_be_visible()
            expect(page.locator('.signature-chapter-2')).to_be_visible()
        record('Mobile navigation/account and reduced-motion chapter access',mobile)
        def runtime():
            assert not errors, 'Browser runtime errors: ' + '; '.join(errors)[:1800]
        record('No browser runtime or hydration errors',runtime)
    finally:
        RESULT.write_text(json.dumps({'base':BASE,'results':results,'runtimeErrors':errors},indent=2)+'\n')
        print('Runtime error count:',len(errors),flush=True)
        print('Results written to '+str(RESULT),flush=True)
        browser.close()
