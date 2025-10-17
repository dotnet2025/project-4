import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { v4 as uuidv4 } from 'uuid';

const AddExpenseForm = () => {
	const { dispatch, categories } = useContext(AppContext);
	const [name, setName] = useState('');
	const [cost, setCost] = useState('');
	const [categoryId, setCategoryId] = useState('');

	const onSubmit = (event) => {
		event.preventDefault();
		const expense = {
			id: uuidv4(),
			name: name,
			cost: parseInt(cost),
			categoryId: categoryId,
		};

		dispatch({
			type: 'ADD_EXPENSE',
			payload: expense,
		});

		setName('');
		setCost('');
		setCategoryId('');
	};

	return (
		<form onSubmit={onSubmit}>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
				<div className='col-span-1'>
					<label htmlFor='name' className='block text-sm font-medium text-gray-700'>Name</label>
					<input
						required='required'
						type='text'
						className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
						id='name'
						value={name}
						onChange={(event) => setName(event.target.value)}
					/>
				</div>
				<div className='col-span-1'>
					<label htmlFor='cost' className='block text-sm font-medium text-gray-700'>Cost</label>
					<input
						required='required'
						type='number'
						className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
						id='cost'
						value={cost}
						onChange={(event) => setCost(event.target.value)}
					/>
				</div>
				<div className='col-span-1'>
					<label htmlFor='category' className='block text-sm font-medium text-gray-700'>Category</label>
					<select
						required
						className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
						id='category'
						value={categoryId}
						onChange={(event) => setCategoryId(event.target.value)}
					>
						<option value=''>Select a category</option>
						{categories.map((category) => (
							<option key={category.id} value={category.id}>
								{category.name}
							</option>
						))}
					</select>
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