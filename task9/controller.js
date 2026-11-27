import { startFinance } from '../task8/controller.js';
import { FinanceModel } from './model.js';
import { FinanceView } from './view.js';
export function startEnhancedFinance() {
  startFinance({ Model: FinanceModel, View: FinanceView });
}
