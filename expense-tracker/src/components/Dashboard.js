import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import ExpenseChart from './ExpenseChart';

const Dashboard = () => {
    const { expenses, budget } = useContext(AppContext);

    const totalExpenses = expenses.reduce((total, item) => {
        return (total += item.cost);
    }, 0);

    const categoryExpenses = expenses.reduce((acc, expense) => {
        const { name, cost } = expense;
        if (!acc[name]) {
            acc[name] = 0;
        }
        acc[name] += cost;
        return acc;
    }, {});

    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                <div className='p-4 bg-gray-100 dark:bg-gray-800 rounded-lg'>
                    <h2 className='text-lg font-semibold'>Budget</h2>
                    <p className='text-2xl'>${budget}</p>
                </div>
                <div className='p-4 bg-gray-100 dark:bg-gray-800 rounded-lg'>
                    <h2 className='text-lg font-semibold'>Remaining</h2>
                    <p className={`text-2xl ${totalExpenses > budget ? 'text-red-500' : 'text-green-500'}`}>
                        ${budget - totalExpenses}
                    </p>
                </div>
                <div className='p-4 bg-gray-100 dark:bg-gray-800 rounded-lg'>
                    <h2 className='text-lg font-semibold'>Total Expenses</h2>
                    <p className='text-2xl'>${totalExpenses}</p>
                </div>
            </div>
            <div className='mt-8'>
                <ExpenseChart />
            </div>
            <div className='mt-8'>
                <h2 className='text-2xl font-semibold mb-4'>Category Breakdown</h2>
                <div className='p-4 bg-gray-100 dark:bg-gray-800 rounded-lg shadow'>
                    <ul>
                        {Object.entries(categoryExpenses).map(([category, total]) => (
                            <li key={category} className='flex justify-between py-2 border-b border-gray-200 dark:border-gray-700'>
                                <span className='font-semibold'>{category}</span>
                                <span>${total}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;