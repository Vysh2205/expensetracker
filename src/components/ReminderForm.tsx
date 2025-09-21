import React, { useState } from 'react';
import { Bell, Plus } from 'lucide-react';
import type { Reminder } from '../types';

interface ReminderFormProps {
  onSubmit: (reminder: Omit<Reminder, 'id' | 'isActive'>) => void;
}

export function ReminderForm({ onSubmit }: ReminderFormProps) {
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (time && description) {
      onSubmit({
        time,
        description
      });
      setTime('');
      setDescription('');
    }
  };

  return (
    <div className="glass-effect rounded-xl p-6 mb-6">
      <div className="flex items-center mb-4">
        <div className="bg-purple-100 p-2 rounded-lg mr-3">
          <Bell className="h-5 w-5 text-purple-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Set Daily Reminder ⏰</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="reminderTime" className="block text-sm font-medium text-gray-700 mb-1">
            Reminder Time 🕒
          </label>
          <input
            id="reminderTime"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="app-input"
            required
          />
          <p className="text-sm text-gray-500 mt-1">Set the time for your daily reminder ✨</p>
        </div>

        <div>
          <label htmlFor="reminderDescription" className="block text-sm font-medium text-gray-700 mb-1">
            Reminder Note 📝
          </label>
          <input
            id="reminderDescription"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="app-input"
            placeholder="Enter a note for your reminder 💭"
            required
          />
        </div>

        <button type="submit" className="app-button">
          <div className="flex items-center justify-center">
            <Plus className="w-5 h-5 mr-2" />
            Set Daily Alarm 🔔
          </div>
        </button>
      </form>
    </div>
  );
}