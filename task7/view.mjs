export class FeedView {
  constructor() {
    this.list = document.querySelector('#posts');
    this.status = document.querySelector('#status');
    this.empty = document.querySelector('#empty');
    this.count = document.querySelector('#count');
    this.retry = document.querySelector('#retry');
    this.search = document.querySelector('#search');
    this.sentinel = document.querySelector('#sentinel');
  }
  bind({ onSearch, onRetry, onMore, onHide }) {
    this.search.addEventListener('input', (event) => onSearch(event.target.value));
    this.retry.addEventListener('click', onRetry);
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onMore();
      },
      { rootMargin: '200px' },
    );
    this.observer.observe(this.sentinel);
    window.addEventListener('pagehide', onHide);
  }
  dispose() {
    this.observer.disconnect();
  }
  nearEnd() {
    return this.sentinel.getBoundingClientRect().top < window.innerHeight + 200;
  }
  render(model) {
    const visible = model.visible;
    const fragment = document.createDocumentFragment();
    visible.forEach((post) => {
      const article = document.createElement('article');
      article.className = 'panel';
      const author = document.createElement('p');
      author.className = 'eyebrow';
      author.textContent = `Запись ${post.id} / Автор ${post.userId}`;
      const title = document.createElement('h2');
      title.textContent = post.title;
      const body = document.createElement('p');
      body.textContent = post.body;
      article.append(author, title, body);
      fragment.append(article);
    });
    this.list.replaceChildren(fragment);
    this.list.setAttribute('aria-busy', String(model.loading));
    this.empty.hidden = visible.length > 0 || !model.posts.length;
    this.count.textContent = `Загружено: ${model.posts.length} · Показано: ${visible.length}`;
    this.status.textContent = model.status;
    this.retry.hidden = !model.failed;
  }
}
