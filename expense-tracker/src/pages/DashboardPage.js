import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Bar } from 'react-chartjs-2';

const DashboardPage = () => {
  const { expenses, categories, theme } = useContext(AppContext);

  const totalExpenses = expenses.reduce((total, item) => {
    return (total += item.cost);
  }, 0);

  const categoryExpenses = {};
  expenses.forEach(expense => {
    const category = categories.find(cat => cat.id === expense.categoryId);
    if (category) {
      if (category.name in categoryExpenses) {
        categoryExpenses[category.name] += expense.cost;
      } else {
        categoryExpenses[category.name] = expense.cost;
      }
    }
  });

  const categoryData = {
    labels: Object.keys(categoryExpenses),
    datasets: [
      {
        label: 'Expenses by Category',
        data: Object.values(categoryExpenses),
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)',
        ],
      },
    ],
  };

  const monthlyExpenses = {};
  expenses.forEach(expense => {
    const month = new Date(expense.date).toLocaleString('default', { month: 'long' });
    if (!monthlyExpenses[month]) {
      monthlyExpenses[month] = 0;
    }
    monthlyExpenses[month] += expense.cost;
  });

  const monthlyData = {
    labels: Object.keys(monthlyExpenses),
    datasets: [
      {
        label: 'Monthly Expenses',
        data: Object.values(monthlyExpenses),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
    ],
  };

  return (
    <div className={`p-4 ${theme === 'dark' ? 'dark' : ''}`}>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Total Expenses</h2>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Budget</h2>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">${budget.toFixed(2)}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Remaining</h2>
          <p className={`text-2xl font-bold ${budget - totalExpenses >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            ${(budget - totalExpenses).toFixed(2)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Monthly Expenses</h2>
          <div style={{ height: '300px' }}>
            <Bar data={monthlyData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Expenses by Category</h2>
          <div style={{ height: '300px' }}>
            <Bar data={categoryData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;