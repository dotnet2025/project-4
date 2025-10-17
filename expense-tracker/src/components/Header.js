import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { FaMoon, FaSun } from 'react-icons/fa';

const Header = () => {
  const { theme, dispatch } = useContext(AppContext);

  const handleThemeToggle = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          <NavLink to="/" className="hover:text-indigo-500">
            Expense Tracker
          </NavLink>
        </h1>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 ${isActive ? 'font-bold' : ''}`
                }
              >
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/expenses"
                className={({ isActive }) =>
                  `text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 ${isActive ? 'font-bold' : ''}`
                }
              >
                Expenses
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  `text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 ${isActive ? 'font-bold' : ''}`
                }
              >
                Categories
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  `text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 ${isActive ? 'font-bold' : ''}`
                }
              >
                Settings
              </NavLink>
            </li>
          </ul>
        </nav>
        <button
          onClick={handleThemeToggle}
          className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          {theme === 'light' ? (
            <FaMoon className="text-gray-800" />
          ) : (
            <FaSun className="text-yellow-400" />
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;