import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { FaMoon, FaSun } from 'react-icons/fa';

const Header = () => {
    const { theme, dispatch } = useContext(AppContext);

    const handleThemeToggle = () => {
        dispatch({ type: 'TOGGLE_THEME' });
    };

    return (
        <header className='flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-800 rounded-lg'>
            <h1 className='text-3xl font-bold text-gray-800 dark:text-white'>Expense Tracker</h1>
            <button onClick={handleThemeToggle} className='p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'>
                {theme === 'light' ? <FaMoon className='text-gray-800' /> : <FaSun className='text-yellow-400' />}
            </button>
        </header>
    );
};

export default Header;