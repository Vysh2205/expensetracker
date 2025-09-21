import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import type { Reminder } from '../types';

const categories = [
  { name: 'Food & Dining', emoji: '🍽️' },
  { name: 'Transportation', emoji: '🚗' },
  { name: 'Shopping', emoji: '🛍️' },
  { name: 'Entertainment', emoji: '🎮' },
  { name: 'Bills & Utilities', emoji: '📱' },
  { name: 'Other', emoji: '📦' }
];

interface ExpenseFormProps {
  onSubmit: (expense: {
    description: string;
    amount: number;
    category: string;
    date: string;
  }) => void;
}

export function ExpenseForm({ onSubmit }: ExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0].name);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      description,
      amount: parseFloat(amount),
      category,
      date
    });
    setDescription('');
    setAmount('');
    setCategory(categories[0].name);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        Add New Expense 💰
      </h3>
      
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Description ✏️
        </label>
        <input
          type="text"
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="app-input"
          placeholder="What did you spend on? 🤔"
        />
      </div>
      
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
          Amount (₹) 💸
        </label>
        <input
          type="number"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          min="0"
          step="0.01"
          className="app-input"
          placeholder="0.00"
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
          Category 📊
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="app-input"
        >
          {categories.map((cat) => (
            <option key={cat.name} value={cat.name}>
              {cat.emoji} {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
          Date 📅
        </label>
        <input
          type="date"
          id="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="app-input"
        />
      </div>

      <button type="submit" className="app-button mt-6">
        <div className="flex items-center justify-center">
          <PlusCircle className="w-5 h-5 mr-2" />
          Add Expense ✨
        </div>
      </button>
    </form>
  );
}