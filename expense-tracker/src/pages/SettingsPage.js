import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const SettingsPage = () => {
  const { theme, dispatch } = useContext(AppContext);

  const handleThemeChange = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <div className="flex items-center">
        <span className="mr-4">Theme:</span>
        <button onClick={handleThemeChange} className="btn btn-primary">
          {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;