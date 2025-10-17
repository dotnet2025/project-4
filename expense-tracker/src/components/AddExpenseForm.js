import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { v4 as uuidv4 } from 'uuid';

const AddExpenseForm = () => {
	const { dispatch } = useContext(AppContext);

	const [name, setName] = useState('');
	const [cost, setCost] = useState('');
	const [date, setDate] = useState('');

	const onSubmit = (event) => {
		event.preventDefault();

		const expense = {
			id: uuidv4(),
			name: name,
			cost: parseInt(cost),
			date: date,
		};

		dispatch({
			type: 'ADD_EXPENSE',
			payload: expense,
		});

		setName('');
		setCost('');
		setDate('');
	};

	return (
		<form onSubmit={onSubmit} className='p-4 bg-gray-100 dark:bg-gray-800 rounded-lg'>
			<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
				<div className='col-span-1'>
					<label htmlFor='name' className='block text-sm font-medium text-gray-700 dark:text-gray-300'>Name</label>
					<input
						required='required'
						type='text'
						className='mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
						id='name'
						value={name}
						onChange={(event) => setName(event.target.value)}
					/>
				</div>
				<div className='col-span-1'>
					<label htmlFor='cost' className='block text-sm font-medium text-gray-700 dark:text-gray-300'>Cost</label>
					<input
						required='required'
						type='number'
						className='mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
						id='cost'
						value={cost}
						onChange={(event) => setCost(event.target.value)}
					/>
				</div>
				<div className='col-span-1'>
					<label htmlFor='date' className='block text-sm font-medium text-gray-700 dark:text-gray-300'>Date</label>
					<input
						required='required'
						type='date'
						className='mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
						id='date'
						value={date}
						onChange={(event) => setDate(event.target.value)}
					/>
				</div>
			</div>
			<div className='mt-4'>
				<button type='submit' className='inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'>
					Add Expense
				</button>
			</div>
		</form>
	);
};

export default AddExpenseForm;