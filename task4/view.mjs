export class BullsAndCowsView {
  constructor() {
    this.form = document.querySelector('#guess-form');
    this.input = document.querySelector('#guess');
    this.check = document.querySelector('#check');
    this.restart = document.querySelector('#new-game');
    this.history = document.querySelector('#history');
    this.count = document.querySelector('#count');
    this.empty = document.querySelector('#empty');
    this.status = document.querySelector('#status');
  }
  bind({ onGuess, onRestart }) {
    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      onGuess(this.input.value);
    });
    this.restart.addEventListener('click', onRestart);
  }
  render({ attempts, won }) {
    const fragment = document.createDocumentFragment();
    attempts.forEach((attempt, index) => {
      const li = document.createElement('li');
      li.textContent = `${index + 1}. ${attempt.guess} → Быки: ${attempt.bulls}, Коровы: ${attempt.cows}`;
      fragment.append(li);
    });
    this.history.replaceChildren(fragment);
    this.count.textContent = `Попыток: ${attempts.length}`;
    this.empty.hidden = attempts.length > 0;
    this.input.disabled = won;
    this.check.disabled = won;
  }
  message(text, invalid = false) {
    this.status.textContent = text;
    if (invalid) this.input.setAttribute('aria-invalid', 'true');
    else this.input.removeAttribute('aria-invalid');
  }
  clearInput(focus = false) {
    this.input.value = '';
    if (focus) this.input.focus();
  }
}
