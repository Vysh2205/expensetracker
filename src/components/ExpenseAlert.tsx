import React from 'react';
import { AlertTriangle, TrendingUp, Wallet, AlertCircle } from 'lucide-react';

interface ExpenseAlertProps {
  monthlyIncome: number;
  currentExpenses: number;
}

export function ExpenseAlert({ monthlyIncome, currentExpenses }: ExpenseAlertProps) {
  const difference = monthlyIncome - currentExpenses;
  const isOverspent = difference < 0;
  const spentPercentage = (currentExpenses / monthlyIncome) * 100;
  const savingsPercentage = ((difference / monthlyIncome) * 100).toFixed(1);
  const isNearThreshold = spentPercentage >= 50 && !isOverspent;

  if (isOverspent) {
    return (
      <div className="glass-effect rounded-xl border-l-4 border-red-400 p-6 mb-6 animate-slide-in">
        <div className="flex items-center">
          <div className="bg-red-100 p-2 rounded-lg">
            <AlertTriangle className="h-6 w-6 text-red-600" />
          </div>
          <div className="ml-4">
            <p className="text-base text-red-700">
              Warning: You've exceeded your monthly income by{' '}
              <span className="font-semibold">₹{Math.abs(difference).toFixed(2)}</span>
            </p>
            <p className="text-sm text-red-600 mt-1">
              Consider reviewing your expenses to stay within your budget of ₹{monthlyIncome.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {isNearThreshold && (
        <div className="glass-effect rounded-xl border-l-4 border-yellow-400 p-6 mb-2 animate-slide-in">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <AlertCircle className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-base text-yellow-700">
                Spending Alert: You've used {spentPercentage.toFixed(1)}% of your monthly income
              </p>
              <p className="text-sm text-yellow-600 mt-1">
                You've spent ₹{currentExpenses.toFixed(2)} out of ₹{monthlyIncome.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="glass-effect rounded-xl border-l-4 border-green-400 p-6 animate-slide-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-green-100 p-2 rounded-lg">
              <Wallet className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-base text-green-700">
                Available Balance: <span className="font-semibold">₹{difference.toFixed(2)}</span>
              </p>
              <p className="text-sm text-green-600 mt-1">
                You're saving {savingsPercentage}% of your monthly income
              </p>
            </div>
          </div>
          <div className="bg-green-50 px-4 py-2 rounded-lg">
            <div className="flex items-center">
              <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-sm font-medium text-green-700">
                Savings: ₹{difference.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className={`h-2.5 rounded-full transition-all duration-500 ${
                spentPercentage >= 50 ? 'bg-yellow-400' : 'bg-green-400'
              }`}
              style={{ width: `${Math.min(spentPercentage, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">0%</span>
            <span className="text-xs text-gray-500">50%</span>
            <span className="text-xs text-gray-500">100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}