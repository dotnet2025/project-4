import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const EditExpenseForm = ({ expense, handleClose }) => {
	const { dispatch, categories } = useContext(AppContext);

	const [name, setName] = useState(expense.name);
	const [cost, setCost] = useState(expense.cost);
	const [categoryId, setCategoryId] = useState(expense.categoryId);

	const onSubmit = (event) => {
		event.preventDefault();

		const updatedExpense = {
			id: expense.id,
			name: name,
			cost: parseInt(cost),
			categoryId: categoryId,
		};

		dispatch({
			type: 'EDIT_EXPENSE',
			payload: updatedExpense,
		});

		handleClose();
	};

	return (
		<div className='fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full'>
			<div className='relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white dark:bg-gray-800'>
				<div className='mt-3 text-center'>
					<h3 className='text-lg leading-6 font-medium text-gray-900 dark:text-gray-200'>Edit Expense</h3>
					<div className='mt-2 px-7 py-3'>
						<form onSubmit={onSubmit}>
							<div className='grid grid-cols-1 gap-4'>
								<div>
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
				<div>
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
					<label htmlFor='category' className='block text-sm font-medium text-gray-700 dark:text-gray-300'>Category</label>
					<select
						required
						className='mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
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
							<div className='items-center px-4 py-3'>
								<button
									id='ok-btn'
									className='px-4 py-2 bg-indigo-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-300'
								>
									Save
								</button>
							</div>
						</form>
					</div>
					<div className='items-center px-4 py-3'>
						<button
							onClick={handleClose}
							className='px-4 py-2 bg-gray-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-300'
						>
							Close
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default EditExpenseForm;