"""One catalog card per combined project, legacy links and nested assets."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
base='http://127.0.0.1:8080'
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(reduced_motion='reduce')
    errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto(base+'/')
    expect(page.locator('.work')).to_have_count(13)
    labels=page.locator('.work-number').all_text_contents()
    for label in ['08–09','10–11','12–13','15–16']: assert labels.count(label)==1,labels
    for n,target in [(8,'task8-9/published/'),(9,'task8-9/published/'),(10,'task10-11/client/'),(11,'task10-11/client/'),(12,'task12-13/'),(13,'task12-13/'),(15,'task15-16/published/'),(16,'task15-16/defense/')]:
        page.goto(f'{base}/task{n}/');page.wait_for_url('**/'+target)
        if n in [8,9,10,11,15]:
            page.goto(f'{base}/task{n}/published/');page.wait_for_url('**/'+target)
    page.goto(base+'/task10-11/client/')
    assert page.locator('h1').evaluate("el => parseFloat(getComputedStyle(el).fontSize)>30")
    page.goto(base+'/task15-16/published/')
    field=page.get_by_role('textbox')
    page.get_by_role('button',name='Добавить',exact=True).click()
    expect(page.get_by_role('alert')).to_have_text('Введите текст задачи.')
    field.fill('Проверка Angular');field.press('Enter')
    expect(page.locator('.list li')).to_have_count(1)
    page.locator('.list input[type="checkbox"]').check()
    expect(page.locator('.stats')).to_contain_text('Выполнено: 1')
    page.get_by_role('button',name='Активные',exact=True).click()
    expect(page.locator('.list li')).to_have_count(0)
    page.get_by_role('button',name='Завершённые',exact=True).click()
    expect(page.locator('.list li')).to_have_count(1)
    page.get_by_role('button',name='Удалить: Проверка Angular',exact=True).click()
    expect(page.locator('.list li')).to_have_count(0)
    page.get_by_role('link',name='Материалы защиты').click()
    expect(page.locator('h1')).to_contain_text('Финансовая ясность')
    assert page.locator('h1').evaluate("el => parseFloat(getComputedStyle(el).fontSize)>30")
    assert not errors,errors
    for name in ['task8-9','task10-11','task12-13','task15-16']: assert Path(name).is_dir()
    assert {p.name for p in Path('task12').iterdir()} == {'index.html'}
    print('PASS: 13 unique cards; all legacy redirects; nested CSS; Angular add/validate/toggle/filter/delete and defense link; one physical Next source with a legacy HTML redirect.')
    browser.close()
