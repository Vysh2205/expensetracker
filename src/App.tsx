import React, { useState } from 'react';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseChart } from './components/ExpenseChart';
import { LoginForm } from './components/LoginForm';
import { ExpenseAlert } from './components/ExpenseAlert';
import { ReminderForm } from './components/ReminderForm';
import { ReminderList } from './components/ReminderList';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useAuth } from './hooks/useAuth';
import type { Expense, Reminder } from './types';
import { Receipt, LogOut, PieChart, Plus, Home, Bell } from 'lucide-react';

function App() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', []);
  const [reminders, setReminders] = useLocalStorage<Reminder[]>('reminders', []);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'home' | 'add' | 'stats' | 'reminders'>('home');
  const { user, isAuthenticated, login, logout } = useAuth();

  const handleAddExpense = (newExpense: Omit<Expense, 'id'>) => {
    const expense = {
      ...newExpense,
      id: crypto.randomUUID(),
    };
    setExpenses([...expenses, expense]);
    setActiveTab('home');
  };

  const handleAddReminder = (newReminder: Omit<Reminder, 'id' | 'isActive'>) => {
    const reminder = {
      ...newReminder,
      id: crypto.randomUUID(),
      isActive: true,
    };
    setReminders([...reminders, reminder]);
  };

  const handleDeleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const handleToggleReminder = (id: string) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, isActive: !r.isActive } : r
    ));
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
  };

  const handleLogout = () => {
    logout();
    setExpenses([]);
    setReminders([]);
  };

  const filteredExpenses = React.useMemo(() => {
    return expenses.filter((expense) => {
      const categoryMatch = filterCategory === 'all' || expense.category === filterCategory;
      const dateMatch = !filterDate || expense.date === filterDate;
      return categoryMatch && dateMatch;
    });
  }, [expenses, filterCategory, filterDate]);

  const expensesByCategory = React.useMemo(() => {
    const groupedExpenses = filteredExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(groupedExpenses).map(([name, value]) => ({
      name,
      value,
    }));
  }, [filteredExpenses]);

  const totalExpenses = React.useMemo(() => {
    return filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [filteredExpenses]);

  if (!isAuthenticated || !user) {
    return <LoginForm onLogin={login} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'add':
        return (
          <div className="card animate-slide-in">
            <ExpenseForm onSubmit={handleAddExpense} />
          </div>
        );
      case 'stats':
        return (
          <div className="card animate-slide-in">
            <ExpenseChart data={expensesByCategory} />
          </div>
        );
      case 'reminders':
        return (
          <div className="animate-slide-in">
            <ReminderForm onSubmit={handleAddReminder} />
            <ReminderList
              reminders={reminders}
              onDelete={handleDeleteReminder}
              onToggle={handleToggleReminder}
            />
          </div>
        );
      default:
        return (
          <>
            <div className="flex space-x-4 mb-4">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="app-input"
              >
                <option value="all">All Categories</option>
                <option value="Food & Dining">Food & Dining</option>
                <option value="Transportation">Transportation</option>
                <option value="Shopping">Shopping</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Bills & Utilities">Bills & Utilities</option>
                <option value="Other">Other</option>
              </select>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="app-input"
              />
            </div>
            <div className="card">
              <ExpenseList
                expenses={filteredExpenses}
                onDelete={handleDeleteExpense}
                onEdit={handleEditExpense}
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="gradient-bg">
      <div className="app-container">
        <div className="nav-bar">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <Receipt className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Expense Tracker ✨</h1>
                <p className="text-sm text-gray-600">👋 {user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-600 hover:text-red-600 transition-colors"
              title="Logout 👋"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-4 pb-24">
          <ExpenseAlert
            monthlyIncome={user?.monthlyIncome || 0}
            currentExpenses={totalExpenses}
          />

          {renderContent()}
        </div>

        <div className="bottom-tab-bar">
          <button
            className={`tab-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            <Home className="h-6 w-6" />
            <span className="text-xs mt-1">Home 🏠</span>
          </button>
          <button
            className={`tab-item ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            <Plus className="h-6 w-6" />
            <span className="text-xs mt-1">Add 💰</span>
          </button>
          <button
            className={`tab-item ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            <PieChart className="h-6 w-6" />
            <span className="text-xs mt-1">Stats 📊</span>
          </button>
          <button
            className={`tab-item ${activeTab === 'reminders' ? 'active' : ''}`}
            onClick={() => setActiveTab('reminders')}
          >
            <Bell className="h-6 w-6" />
            <span className="text-xs mt-1">Alerts 🔔</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;