interface IPeriodTotals {
  income: number;
  expense: number;
  invested: number;
}

export interface IBalance {
  income: number;
  expense: number;
  balance: number;
  invested: number;
  current: IPeriodTotals;
  previous: IPeriodTotals;
}
