import React, { useEffect } from 'react';
import { Bell, Trash2, Check } from 'lucide-react';
import type { Reminder } from '../types';

interface ReminderListProps {
  reminders: Reminder[];
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export function ReminderList({ reminders, onDelete, onToggle }: ReminderListProps) {
  useEffect(() => {
    // Check for notifications permission
    if ('Notification' in window) {
      Notification.requestPermission();
    }

    // Set up interval to check reminders
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      reminders.forEach(reminder => {
        if (reminder.isActive && reminder.time === currentTime) {
          // Show notification
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Expense Reminder', {
              body: reminder.description,
              icon: '/vite.svg'
            });
          }
        }
      });
    }, 1000 * 30); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [reminders]);

  const activeReminders = reminders.filter(r => r.isActive);
  
  if (activeReminders.length === 0) {
    return (
      <div className="text-center text-gray-500 py-4">
        No active reminders
      </div>
    );
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const date = new Date();
    date.setHours(parseInt(hours, 10));
    date.setMinutes(parseInt(minutes, 10));
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-3">
      {activeReminders.map((reminder) => (
        <div
          key={reminder.id}
          className="glass-effect rounded-lg p-4 flex items-center justify-between"
        >
          <div className="flex items-center">
            <div className="bg-purple-100 p-2 rounded-lg mr-3">
              <Bell className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-gray-900 font-medium">
                {formatTime(reminder.time)}
              </p>
              <p className="text-sm text-gray-500">
                {reminder.description}
              </p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => onToggle(reminder.id)}
              className="p-2 text-green-600 hover:text-green-800 transition-colors"
              title="Toggle reminder"
            >
              <Check className="h-5 w-5" />
            </button>
            <button
              onClick={() => onDelete(reminder.id)}
              className="p-2 text-red-600 hover:text-red-800 transition-colors"
              title="Delete reminder"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}