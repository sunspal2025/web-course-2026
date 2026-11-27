export const size = 20;
export const cell = 20;
export const moveInterval = 150;
export const directions = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
export class SnakeModel {
  constructor() {
    this.reset();
  }
  reset() {
    this.snake = [
      { x: 5, y: 10 },
      { x: 4, y: 10 },
      { x: 3, y: 10 },
    ];
    this.direction = directions.right;
    this.pendingDirection = this.direction;
    this.score = 0;
    this.gameOver = false;
    this.paused = false;
    this.turnQueued = false;
    this.message = 'Игра идёт.';
    this.apple = this.spawnApple();
  }
  spawnApple() {
    const free = [];
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++)
        if (!this.snake.some((segment) => segment.x === x && segment.y === y)) free.push({ x, y });
    return free.length ? free[Math.floor(Math.random() * free.length)] : null;
  }
  checkCollision(head, body) {
    return (
      head.x < 0 ||
      head.x >= size ||
      head.y < 0 ||
      head.y >= size ||
      body.some((segment) => segment.x === head.x && segment.y === head.y)
    );
  }
  finish(message) {
    this.gameOver = true;
    this.message = `${message} Итоговый счёт: ${this.score}.`;
  }
  update() {
    if (this.gameOver || this.paused) return;
    this.direction = this.pendingDirection;
    this.turnQueued = false;
    const head = { x: this.snake[0].x + this.direction.x, y: this.snake[0].y + this.direction.y };
    const eating = this.apple && head.x === this.apple.x && head.y === this.apple.y;
    // Хвост покидает клетку на обычном ходу: в него можно переместить голову.
    if (this.checkCollision(head, eating ? this.snake : this.snake.slice(0, -1))) {
      this.finish('Игра окончена.');
      return;
    }
    this.snake.unshift(head);
    if (eating) {
      this.score++;
      this.apple = this.spawnApple();
      if (!this.apple) this.finish('Победа! Поле заполнено.');
    } else this.snake.pop();
  }
  changeDirection(name) {
    const next = directions[name];
    if (!next || this.gameOver || this.paused || this.turnQueued) return;
    if (next.x === -this.direction.x && next.y === -this.direction.y) return;
    this.pendingDirection = next;
    this.turnQueued = true;
  }
  pause(value = !this.paused) {
    if (this.gameOver) return;
    this.paused = value;
    this.message = value ? 'Пауза.' : 'Игра идёт.';
  }
}
