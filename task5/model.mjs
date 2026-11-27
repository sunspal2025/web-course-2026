export class SimonModel {
  constructor() {
    this.reset();
  }
  reset() {
    this.sequence = [];
    this.playerIndex = 0;
    this.phase = 'idle';
  }
  nextRound() {
    this.phase = 'showing';
    this.playerIndex = 0;
    this.sequence.push(Math.floor(Math.random() * 4));
  }
  answer(index) {
    if (this.phase !== 'input') return 'ignored';
    if (this.sequence[this.playerIndex] !== index) {
      this.phase = 'over';
      return 'wrong';
    }
    this.playerIndex++;
    if (this.playerIndex === this.sequence.length) {
      this.phase = 'between';
      return 'complete';
    }
    return 'correct';
  }
}
