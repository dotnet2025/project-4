import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ExpenseChart = () => {
    const { expenses, theme } = useContext(AppContext);

    const processData = (expenses) => {
        const monthlyTotals = {};

        expenses.forEach(expense => {
            const month = new Date(expense.date).toLocaleString('default', { month: 'long', year: 'numeric' });
            if (!monthlyTotals[month]) {
                monthlyTotals[month] = 0;
            }
            monthlyTotals[month] += expense.cost;
        });

        const sortedMonths = Object.keys(monthlyTotals).sort((a, b) => new Date(a) - new Date(b));

        const data = {
            labels: sortedMonths,
            datasets: [
                {
                    label: 'Total Expenses',
                    data: sortedMonths.map(month => monthlyTotals[month]),
                    backgroundColor: theme === 'dark' ? 'rgba(107, 114, 128, 0.6)' : 'rgba(75, 192, 192, 0.6)',
                },
            ],
        };

        return data;
    };

    const data = processData(expenses);

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: theme === 'dark' ? '#f3f4f6' : '#374151',
                }
            },
            title: {
                display: true,
                text: 'Monthly Expense Report',
                color: theme === 'dark' ? '#f3f4f6' : '#374151',
            },
        },
        scales: {
            x: {
                ticks: {
                    color: theme === 'dark' ? '#f3f4f6' : '#374151',
                },
                grid: {
                    color: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                }
            },
            y: {
                ticks: {
                    color: theme === 'dark' ? '#f3f4f6' : '#374151',
                },
                grid: {
                    color: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                }
            }
        }
    };

    return (
        <div className='p-4 bg-gray-50 dark:bg-gray-800 rounded-lg shadow'>
            <Bar data={data} options={options} />
        </div>
    );
};

export default ExpenseChart;