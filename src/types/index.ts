export interface Member {
    id: string;
    name: string;
    expenses: Expense[];
};

export interface Expense {
    id: string;
    date: string;
    amount: number;
    description: string;
    memberId: string;
};

export interface ExpenseTrackerState {
  members: Member[];
  totalExpenses: number;
  averageExpense: number;
};