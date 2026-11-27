export class SimonView {
  constructor() {
    this.pads = [...document.querySelectorAll('[data-pad]')];
    this.status = document.querySelector('#status');
    this.level = document.querySelector('#level');
    this.start = document.querySelector('#start');
    this.sound = document.querySelector('#sound');
    this.audio = null;
  }
  bind({ onPad, onStart, onHide }) {
    this.pads.forEach((pad, index) => pad.addEventListener('click', () => onPad(index)));
    this.start.addEventListener('click', onStart);
    window.addEventListener('pagehide', onHide);
  }
  render(model, message) {
    this.pads.forEach((pad) => {
      pad.disabled = model.phase !== 'input';
    });
    this.level.textContent = `Уровень: ${model.sequence.length}`;
    if (message) this.status.textContent = message;
  }
  highlight(index, active) {
    this.pads[index].classList.toggle('active', active);
  }
  clearHighlights() {
    this.pads.forEach((pad) => pad.classList.remove('active'));
  }
  tone(index) {
    if (!this.sound.checked) return;
    try {
      this.audio ??= new AudioContext();
      if (this.audio.state === 'suspended') this.audio.resume().catch(() => {});
      const oscillator = this.audio.createOscillator();
      const gain = this.audio.createGain();
      oscillator.frequency.value = [261.63, 329.63, 392, 523.25][index];
      gain.gain.setValueAtTime(0.07, this.audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audio.currentTime + 0.25);
      oscillator.connect(gain);
      gain.connect(this.audio.destination);
      oscillator.start();
      oscillator.stop(this.audio.currentTime + 0.25);
    } catch {
      /* Отсутствие аудио не мешает игре. */
    }
  }
}
