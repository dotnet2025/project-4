import React, { useContext } from 'react';
import 'tailwindcss/tailwind.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ExpenseList from './components/ExpenseList';
import AddExpenseForm from './components/AddExpenseForm';
import { AppContext } from './context/AppContext';

const App = () => {
    const { theme } = useContext(AppContext);

    return (
        <div className={`${theme === 'dark' ? 'dark' : ''}`}>
            <div className='container mx-auto p-4 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen'>
                <Header />
                <div className='mt-8'>
                    <Dashboard />
                </div>
                <div className='mt-8'>
                    <h2 className='text-2xl font-semibold mb-4'>Add Expense</h2>
                    <AddExpenseForm />
                </div>
                <div className='mt-8'>
                    <h2 className='text-2xl font-semibold mb-4'>Expenses</h2>
                    <ExpenseList />
                </div>
            </div>
        </div>
    );
};

export default App;