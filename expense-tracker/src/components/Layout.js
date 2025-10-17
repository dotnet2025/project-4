import React, { useContext } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import { AppContext } from '../context/AppContext';

const Layout = () => {
  const { theme } = useContext(AppContext);

  return (
    <div className={theme}>
      <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen">
        <Header />
        <main className="container mx-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;