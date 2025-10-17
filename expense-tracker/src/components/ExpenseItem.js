import React, { useContext, useState } from 'react';
import { TiDelete, TiEdit } from 'react-icons/ti';
import { AppContext } from '../context/AppContext';
import EditExpenseForm from './EditExpenseForm';

const ExpenseItem = (props) => {
	const { dispatch, categories } = useContext(AppContext);
	const [isEditing, setIsEditing] = useState(false);

	const handleDeleteExpense = () => {
		dispatch({
			type: 'DELETE_EXPENSE',
			payload: props.id,
		});
	};

	const handleEdit = () => {
		setIsEditing(true);
	};

	const handleClose = () => {
		setIsEditing(false);
	};

	const category = categories.find((cat) => cat.id === props.categoryId);

	return (
		<>
			<li className='list-group-item flex justify-between items-center py-2 px-4 mb-2 border rounded-lg bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'>
				<div>
					<span className='font-semibold'>{props.name}</span>
					<span className='block text-sm text-gray-500 dark:text-gray-400'>{category ? category.name : 'Uncategorized'}</span>
				</div>
				<div>
					<span className='bg-blue-500 text-white text-sm font-semibold mr-2 px-2.5 py-0.5 rounded-full'>
						${props.cost}
					</span>
					<TiEdit size='1.5em' onClick={handleEdit} className='cursor-pointer text-blue-500 hover:text-blue-700 mr-2' />
					<TiDelete size='1.5em' onClick={handleDeleteExpense} className='cursor-pointer text-red-500 hover:text-red-700' />
				</div>
			</li>
			{isEditing && <EditExpenseForm expense={props} handleClose={handleClose} />}
		</>
	);
};

export default ExpenseItem;