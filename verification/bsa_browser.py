"""New syllabus E2E: React 8/9, Express client 11 and self-contained Next API."""
from playwright.sync_api import sync_playwright, expect
from urllib.request import urlopen, Request
import json
base='http://127.0.0.1:8080'
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(reduced_motion='reduce',viewport={'width':1440,'height':1000})
    errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
    for n in ['8-9']:
        page.goto(f'{base}/task{n}/published/')
        page.locator('#task-input').fill('Задача Б');page.locator('#task-input').press('Enter')
        page.get_by_label('Состояние новой задачи').select_option('true')
        page.locator('#task-input').fill('Задача А');page.get_by_role('button',name='Добавить',exact=True).click()
        expect(page.locator('.list li')).to_have_count(2)
        page.get_by_role('button',name='Завершённые',exact=True).click();expect(page.locator('.list .text')).to_have_text('Задача А')
        page.get_by_role('button',name='Все',exact=True).click()
        if n=='8-9':
            page.get_by_label('Сортировка').select_option('alpha');expect(page.locator('.list .text').first).to_have_text('Задача А')
            page.reload();expect(page.locator('.list li')).to_have_count(2)
        page.locator('.list button').first.click();expect(page.locator('.list li')).to_have_count(1)
        print(f'PASS task{n}: React add, initial completed state, filters, delete'+(', sorting and persistence' if n=='8-9' else ''),flush=True)
    def proxy(route):
        response=route.fetch(url=route.request.url.replace('http://localhost:3001','http://127.0.0.1:3301'));route.fulfill(response=response)
    page.route('http://localhost:3001/**',proxy)
    requests=[];page.on('request',lambda req:requests.append(req.url))
    page.goto(base+'/task10-11/client/');expect(page.locator('#connection')).to_contain_text('Подключено')
    form=page.locator('#transaction-form');count=page.locator('#transactions li').count()
    form.locator('[name="amount"]').fill('321.50');form.locator('[name="date"]').fill('2026-11-28');form.locator('[name="comment"]').fill('BSA Express QA');page.locator('#save').click()
    expect(page.locator('#message')).to_have_text('Операция сохранена.')
    row=page.locator('#transactions li').filter(has_text='BSA Express QA');row.get_by_role('button',name='Изменить').click()
    form.locator('[name="amount"]').fill('654');page.locator('#save').click();expect(row).to_contain_text('654,00')
    page.locator('#filters [name="type"]').select_option('income');expect(page.locator('#transactions li')).to_have_count(1)
    assert any('type=income' in url for url in requests),requests
    page.locator('#reset').click();expect(page.locator('#transactions li')).to_have_count(count+1)
    page.locator('#filters [name="from"]').fill('2026-12-01');expect(page.locator('#transactions li')).to_have_count(0)
    assert any('from=2026-12-01' in url for url in requests)
    page.locator('#reset').click();row=page.locator('#transactions li').filter(has_text='BSA Express QA');row.get_by_role('button',name='Удалить').click();expect(page.locator('#transactions li')).to_have_count(count)
    print('PASS task10-11/client: Express CRUD, PUT, SQL filter query parameters, date filter and reset',flush=True)
    page.unroute('http://localhost:3001/**')
    page.route('http://localhost:3001/**', lambda route: route.abort())
    page.goto('http://127.0.0.1:3300/');expect(page.locator('.list li')).to_have_count(2)
    page.get_by_role('link',name='Новая операция ↗').click()
    page.get_by_text('Создать категорию',exact=True).first.click()
    page.get_by_label('Название категории').fill('Next QA category')
    page.get_by_role('button',name='Создать категорию',exact=True).click()
    expect(page.locator('[name="categoryId"] option').filter(has_text='Next QA category')).to_have_count(1)
    page.locator('[name="amount"]').fill('789');page.locator('[name="categoryId"]').select_option('1');page.locator('[name="comment"]').fill('BSA Next QA')
    page.get_by_role('button',name='Добавить операцию',exact=True).click()
    row=page.locator('.list li').filter(has_text='BSA Next QA');expect(row).to_be_visible()
    row.locator('.text a').click();expect(page.locator('main')).to_contain_text('BSA Next QA')
    page.get_by_role('link',name='Редактировать операцию ↗').click();page.locator('[name="amount"]').fill('987');page.get_by_role('button',name='Сохранить изменения',exact=True).click()
    row=page.locator('.list li').filter(has_text='BSA Next QA');expect(row).to_contain_text('987,00')
    page.get_by_label('Тип операций').select_option('income');expect(page.locator('.list li')).to_have_count(1)
    page.get_by_label('Тип операций').select_option('all');row=page.locator('.list li').filter(has_text='BSA Next QA');row.get_by_role('button',name='Удалить',exact=True).click();expect(page.locator('.list li')).to_have_count(2)
    print('PASS task12-13: own API routes, create/edit/delete/details and server filtering without localhost:3001',flush=True)
    for n in ['8-9','10-11/client']:
        for width in [375,768,1440]:
            page.set_viewport_size({'width':width,'height':1000});page.goto(f'{base}/task{n}/'+('published/' if n=='8-9' else ''))
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(n,width)
    assert not errors,errors
    print('PASS responsive pages and no uncaught JavaScript errors',flush=True)
    browser.close()
