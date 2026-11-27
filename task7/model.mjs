export class FeedModel {
  constructor() {
    this.posts = [];
    this.page = 1;
    this.loading = false;
    this.exhausted = false;
    this.failed = false;
    this.query = '';
    this.status = '';
  }
  get visible() {
    return this.posts.filter((post) => post.title.toLocaleLowerCase().includes(this.query));
  }
  get canLoad() {
    return !this.loading && !this.exhausted && !this.failed && !this.query;
  }
  search(value) {
    this.query = value.trim().toLocaleLowerCase();
  }
  async loadMore() {
    if (!this.canLoad) return;
    this.loading = true;
    this.status = 'Загрузка…';
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${this.page}&_limit=10`,
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const batch = await response.json();
      if (
        !Array.isArray(batch) ||
        !batch.every(
          (post) => post && typeof post.title === 'string' && typeof post.body === 'string',
        )
      )
        throw new Error('Неверный формат ответа');
      this.posts.push(...batch);
      this.page++;
      this.exhausted = batch.length < 10 || this.posts.length >= 100;
      this.status = this.exhausted ? 'Больше постов нет' : '';
    } catch {
      this.failed = true;
      this.status = 'Не удалось загрузить посты. Проверьте соединение и повторите попытку.';
    } finally {
      this.loading = false;
    }
  }
}
