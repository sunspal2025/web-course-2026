import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createModel } from '../task10-11/server/model.js';
import { createApp } from '../task10-11/server/app.js';

test('Express and SQLite: full API contract, validation, SQL filters and persistence', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'course-sql-'));
  const filename = join(directory, 'database.sqlite');
  const { db, repository } = createModel(filename);
  const server = createApp(repository).listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  async function request(path, method = 'GET', body, expected = 200) {
    const response = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, ...(body === undefined ? {} : {body: JSON.stringify(body)}) });
    const data = response.status === 204 ? null : await response.json();
    assert.equal(response.status, expected, JSON.stringify(data));
    console.log(`${method} ${path} -> ${response.status}`);
    return data;
  }
  try {
    const categories = await request('/categories'); assert.ok(categories.length >= 2);
    const category = await request('/categories','POST',{name:'QA',type:'expense'},201);
    await request('/categories','POST',{name:'',type:'bad'},400);
    const data = {amount:123.45,category_id:category.id,date:'2026-11-20',comment:'QA'};
    const item = await request('/transactions','POST',data,201);
    assert.equal((await request(`/transactions?category_id=${category.id}&type=expense&from=2026-11-01&to=2026-11-30`)).length,1);
    assert.equal((await request(`/transactions?category_id=${category.id}&type=income`)).length,0);
    for (const invalid of [{amount:0},{amount:'12'},{amount:0.001},{category_id:99999},{date:'2026-02-30'}]) await request('/transactions','POST',{...data,...invalid},400);
    await request('/transactions?from=2026-12-01&to=2026-01-01','GET',undefined,400);
    await request('/transactions?category_id=1%20OR%201=1','GET',undefined,400);
    await request('/transactions/99999','PUT',data,404);
    await request('/transactions/99999','DELETE',undefined,404);
    const updated = await request(`/transactions/${item.id}`,'PUT',{...data,amount:222}); assert.equal(updated.amount,222);
    const reopened = createModel(filename); assert.equal(reopened.repository.getTransaction(item.id).amount,222); reopened.db.close();
    await request(`/transactions/${item.id}`,'DELETE',undefined,204);
    await request(`/transactions/${item.id}`,'GET',undefined,404);
  } finally { await new Promise(resolve => server.close(resolve)); db.close(); rmSync(directory,{recursive:true,force:true}); }
});
test('Express serializes unexpected repository failures as HTTP 500 JSON', async () => {
 const server=createApp({ categories(){ throw new Error('private detail'); } }).listen(0,'127.0.0.1');await new Promise(resolve=>server.once('listening',resolve));
 try { const response=await fetch(`http://127.0.0.1:${server.address().port}/categories`);assert.equal(response.status,500);assert.deepEqual(await response.json(),{error:'Ошибка сервера. Попробуйте ещё раз.'}); }
 finally {await new Promise(resolve=>server.close(resolve));}
});
