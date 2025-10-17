import { render, screen } from '@testing-library/react';
import App from './App';
import { AppProvider } from './context/AppContext';

jest.mock('./components/ExpenseChart', () => () => <div>Expense Chart</div>);

test('renders Expense Tracker header', () => {
  render(
    <AppProvider>
      <App />
    </AppProvider>
  );
  const linkElement = screen.getByText(/Expense Tracker/i);
  expect(linkElement).toBeInTheDocument();
});

test('renders dashboard with summary statistics', () => {
  render(
    <AppProvider>
      <App />
    </AppProvider>
  );
  expect(screen.getByText(/Budget/i)).toBeInTheDocument();
  expect(screen.getByText(/Remaining/i)).toBeInTheDocument();
  expect(screen.getByText(/Total Expenses/i)).toBeInTheDocument();
});