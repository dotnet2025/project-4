import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import ExpenseItem from '../components/ExpenseItem';
import AddExpenseForm from '../components/AddExpenseForm';

const ExpensesPage = () => {
  const { expenses } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExpenses = expenses.filter((expense) =>
    expense.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Expenses</h1>
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Type to search..."
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      <ul className="list-group">
        {filteredExpenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            id={expense.id}
            name={expense.name}
            cost={expense.cost}
            date={expense.date}
            categoryId={expense.categoryId}
          />
        ))}
      </ul>
      <div className="mt-4">
        <AddExpenseForm />
      </div>
    </div>
  );
};

export default ExpensesPage;