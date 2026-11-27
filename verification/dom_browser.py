"""DOM regression checks: safe text, focus and non-duplicating delegated handlers."""
from playwright.sync_api import sync_playwright, expect
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto('http://127.0.0.1:8080/task3/')
    page.locator('#task-input').fill('<img src=x onerror="alert(1)">')
    page.locator('#task-input').press('Enter')
    for completed in [True, False, True]:
        checkbox = page.locator('#tasks input')
        checkbox.focus()
        checkbox.press('Space')
        expect(page.locator('#tasks input')).to_be_focused()
        assert page.locator('#tasks input').is_checked() == completed
        expect(page.locator('#tasks li')).to_have_count(1)
    expect(page.locator('#tasks img')).to_have_count(0)
    page.locator('#tasks button').click()
    expect(page.locator('#tasks li')).to_have_count(0)
    expect(page.locator('#task-input')).to_be_focused()
    page.route('https://jsonplaceholder.typicode.com/posts?*', lambda route: route.fulfill(json=[{'id':1,'userId':1,'title':'<script>alert(1)</script>','body':'<img src=x onerror=alert(1)>'}]))
    page.goto('http://127.0.0.1:8080/task7/')
    expect(page.locator('#posts article')).to_have_count(1)
    expect(page.locator('#posts h2')).to_have_text('<script>alert(1)</script>')
    expect(page.locator('#posts script, #posts img')).to_have_count(0)
    assert not errors, errors
    print('PASS: task3 delegated events, checkbox focus and safe text; task7 remote text is never HTML; no page errors.')
    browser.close()
