import React, { createContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import useLocalStorage from '../hooks/useLocalStorage';

export const AppReducer = (state, action) => {
	switch (action.type) {
		case 'ADD_EXPENSE':
			return {
				...state,
				expenses: [...state.expenses, action.payload],
			};
		case 'DELETE_EXPENSE':
			return {
				...state,
				expenses: state.expenses.filter(
					(expense) => expense.id !== action.payload
				),
			};
		case 'EDIT_EXPENSE':
			return {
				...state,
				expenses: state.expenses.map((expense) =>
					expense.id === action.payload.id ? action.payload : expense
				),
			};
		case 'ADD_CATEGORY':
			return {
				...state,
				categories: [...state.categories, action.payload],
			};
		case 'DELETE_CATEGORY':
			return {
				...state,
				categories: state.categories.filter(
					(category) => category.id !== action.payload
				),
			};
		case 'EDIT_CATEGORY':
			return {
				...state,
				categories: state.categories.map((category) => {
					if (category.id === action.payload.id) {
						return {
							...category,
							name: action.payload.name,
						};
					}
					return category;
				}),
			};
		case 'SET_BUDGET':
			return {
				...state,
				budget: action.payload,
			};
		case 'TOGGLE_THEME':
			return {
				...state,
				theme: state.theme === 'light' ? 'dark' : 'light',
			};
		default:
			return state;
	}
};

const initialState = {
	budget: 3000,
	expenses: [
		{ id: uuidv4(), name: 'Shopping', cost: 50, date: '2023-01-15', categoryId: '1' },
		{ id: uuidv4(), name: 'Holiday', cost: 300, date: '2023-01-20', categoryId: '2' },
		{ id: uuidv4(), name: 'Transportation', cost: 70, date: '2023-02-10', categoryId: '3' },
		{ id: uuidv4(), name: 'Fuel', cost: 40, date: '2023-02-25', categoryId: '4' },
		{ id: uuidv4(), name: 'Child Care', cost: 500, date: '2023-03-01', categoryId: '5' },
	],
	categories: [
		{ id: '1', name: 'Shopping' },
		{ id: '2', name: 'Holiday' },
		{ id: '3', name: 'Transportation' },
		{ id: '4', name: 'Fuel' },
		{ id: '5', name: 'Child Care' },
	],
	theme: 'light',
};

export const AppContext = createContext();

export const AppProvider = (props) => {
	const [state, dispatch] = useReducer(AppReducer, initialState, () => {
        const localData = localStorage.getItem('expense-tracker-data');
        return localData ? JSON.parse(localData) : initialState;
    });

	useEffect(() => {
		localStorage.setItem('expense-tracker-data', JSON.stringify(state));
	}, [state]);

	return (
		<AppContext.Provider
			value={{
				expenses: state.expenses,
				categories: state.categories,
				budget: state.budget,
				theme: state.theme,
				dispatch,
			}}
		>
			{props.children}
		</AppContext.Provider>
	);
};