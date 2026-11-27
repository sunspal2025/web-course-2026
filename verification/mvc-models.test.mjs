import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { BullsAndCowsModel } from '../task4/model.mjs';
import { SimonModel } from '../task5/model.mjs';
import { SnakeModel, directions } from '../task6/model.mjs';
import { FeedModel } from '../task7/model.mjs';

test('Bulls and cows: invalid guesses do not mutate state; win blocks further attempts; reset', () => {
  const model = new BullsAndCowsModel();
  model.secret = '0123';
  assert.throws(() => model.guess('1123'));
  assert.equal(model.attempts.length, 0);
  assert.deepEqual(model.guess('0312'), { bulls: 1, cows: 3 });
  model.guess('0123');
  assert.equal(model.won, true);
  model.guess('4567');
  assert.equal(model.attempts.length, 2);
  model.reset();
  assert.equal(model.won, false);
  assert.deepEqual(model.attempts, []);
});
test('Simon: ignores playback clicks, checks order, advances exactly once and resets', () => {
  const model = new SimonModel();
  model.nextRound();
  const first = model.sequence[0];
  assert.equal(model.answer(first), 'ignored');
  model.phase = 'input';
  assert.equal(model.answer(first), 'complete');
  assert.equal(model.answer(first), 'ignored');
  model.nextRound();
  assert.equal(model.sequence.length, 2);
  model.phase = 'input';
  assert.equal(model.answer((first + 1) % 4), 'wrong');
  assert.equal(model.phase, 'over');
  model.reset();
  assert.deepEqual(model.sequence, []);
});
test('Snake: grows on apple, spawns on a free cell, forbids reversal and two turns per tick', () => {
  const model = new SnakeModel();
  model.apple = { x: 6, y: 10 };
  model.update();
  assert.equal(model.snake.length, 4);
  assert.equal(model.score, 1);
  assert.ok(!model.snake.some((s) => s.x === model.apple.x && s.y === model.apple.y));
  model.changeDirection('left');
  assert.equal(model.pendingDirection, directions.right);
  model.changeDirection('up');
  model.changeDirection('left');
  assert.equal(model.pendingDirection, directions.up);
});
test('Snake: walls, body, moving tail, paused state and full-board victory', () => {
  const model = new SnakeModel();
  model.snake = [
    { x: 19, y: 5 },
    { x: 18, y: 5 },
    { x: 17, y: 5 },
  ];
  model.update();
  assert.equal(model.gameOver, true);
  model.reset();
  model.snake = [
    { x: 5, y: 5 },
    { x: 5, y: 6 },
    { x: 4, y: 6 },
    { x: 4, y: 5 },
    { x: 4, y: 4 },
    { x: 5, y: 4 },
  ];
  model.pendingDirection = directions.down;
  model.update();
  assert.equal(model.gameOver, true);
  model.reset();
  model.snake = [
    { x: 5, y: 5 },
    { x: 5, y: 6 },
    { x: 4, y: 6 },
    { x: 4, y: 5 },
  ];
  model.pendingDirection = directions.left;
  model.apple = { x: 0, y: 0 };
  model.update();
  assert.equal(model.gameOver, false);
  model.pause(true);
  const before = JSON.stringify(model.snake);
  model.update();
  assert.equal(JSON.stringify(model.snake), before);
  model.reset();
  model.snake = [];
  for (let y = 0; y < 20; y++)
    for (let x = 0; x < 20; x++) if (x !== 1 || y !== 0) model.snake.push({ x, y });
  model.apple = { x: 1, y: 0 };
  model.update();
  assert.equal(model.apple, null);
  assert.equal(model.gameOver, true);
  assert.match(model.message, /Победа/);
});
test('Feed: prevents overlapping requests, keeps data on HTTP failure, retries the same page and filters locally', async () => {
  const original = globalThis.fetch;
  let resolve,
    count = 0;
  try {
    globalThis.fetch = () => {
      count++;
      return new Promise((done) => {
        resolve = done;
      });
    };
    const model = new FeedModel();
    const pending = model.loadMore();
    await model.loadMore();
    assert.equal(count, 1);
    resolve({
      ok: true,
      json: async () =>
        Array.from({ length: 10 }, (_, i) => ({ id: i, title: `Post ${i}`, body: 'Body' })),
    });
    await pending;
    assert.equal(model.page, 2);
    model.search('POST 1');
    assert.equal(model.visible.length, 1);
    await model.loadMore();
    assert.equal(count, 1);
    model.search('');
    globalThis.fetch = async () => ({ ok: false, status: 500 });
    await model.loadMore();
    assert.equal(model.failed, true);
    assert.equal(model.page, 2);
    assert.equal(model.posts.length, 10);
    model.failed = false;
    globalThis.fetch = async () => ({ ok: true, json: async () => [] });
    await model.loadMore();
    assert.equal(model.exhausted, true);
  } finally {
    globalThis.fetch = original;
  }
});

test('Finance: filters do not mutate data, invalid ranges show nothing, rounding rejects sub-cent amounts', async () => {
  const { FinanceModel } = await import('../task8/model.js');
  const model = new FinanceModel(true);
  model.transactions = [
    { id: 1, type: 'income', amount: 20, date: '2026-10-01', categoryId: '1' },
    { id: 2, type: 'expense', amount: 5.5, date: '2026-10-02', categoryId: '2' },
  ];
  model.categories = [
    { id: '1', type: 'income' },
    { id: '2', type: 'expense' },
  ];
  assert.deepEqual(model.summary, { income: 20, expense: 5.5, balance: 14.5 });
  model.settings.type = 'income';
  assert.equal(model.visible.length, 1);
  assert.equal(model.transactions.length, 2);
  model.settings.from = '2026-11-01';
  model.settings.to = '2026-10-01';
  assert.equal(model.invalidRange, true);
  assert.equal(model.visible.length, 0);
  assert.equal(
    model.validate({ amount: '0.001', categoryId: '2', type: 'expense', date: '2026-10-01' })
      .amount,
    true,
  );
  assert.equal(
    model.validate({ amount: '1', categoryId: '1', type: 'expense', date: '2026-10-01' })
      .categoryId,
    true,
  );
});
test('Next finance: immutable selection, category totals, validation', async () => {
  const { selectTransactions, categoryExpenses, validateTransaction } =
    await import('../task12/models/finance.js');
  const items = [
    { id: 1, type: 'expense', categoryId: 1, amount: 0.1, date: '2026-10-01' },
    { id: 2, type: 'expense', categoryId: 1, amount: 0.2, date: '2026-10-02' },
  ];
  const categories = [{ id: 1, type: 'expense', name: 'Еда' }];
  assert.equal(selectTransactions(items, 'all')[0].id, 2);
  assert.equal(items[0].id, 1);
  assert.equal(categoryExpenses(items, categories)[0].sum, 0.3);
  assert.equal(
    validateTransaction(
      { amount: 1, type: 'expense', categoryId: '1', date: '2026-10-01' },
      categories,
    ),
    '',
  );
});
test('Angular model: add, validate, toggle, select, remove without Angular or DOM', async () => {
  const { default: ts } = await import('typescript');
  const source = await readFile(new URL('../task15/src/app/model.ts', import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  });
  const { TodoModel } = await import(
    `data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`
  );
  const model = new TodoModel();
  assert.equal(model.add('   '), false);
  model.add('  A  ');
  model.add('B');
  const id = model.tasks[0].id;
  assert.equal(model.tasks[0].text, 'A');
  model.toggle(id);
  assert.equal(model.completed, 1);
  assert.equal(model.select('active').length, 1);
  model.remove(id);
  assert.equal(model.tasks.length, 1);
});
