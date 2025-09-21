export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export interface ExpensesByCategory {
  name: string;
  value: number;
}

export interface User {
  email: string;
  password: string;
  monthlyIncome: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface Reminder {
  id: string;
  time: string;
  description: string;
  isActive: boolean;
}