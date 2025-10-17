import React, { createContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

// 5. The reducer - this is used to update the state, based on the action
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

// 1. Sets the initial state when the app loads
const initialState = {
	budget: 3000,
	expenses: [
		{ id: uuidv4(), name: 'Shopping', cost: 50, date: '2023-01-15' },
		{ id: uuidv4(), name: 'Holiday', cost: 300, date: '2023-01-20' },
		{ id: uuidv4(), name: 'Transportation', cost: 70, date: '2023-02-10' },
		{ id: uuidv4(), name: 'Fuel', cost: 40, date: '2023-02-25' },
		{ id: uuidv4(), name: 'Child Care', cost: 500, date: '2023-03-01' },
	],
	theme: 'light',
};

// 2. Creates the context this is the thing our components import and use to get the state
export const AppContext = createContext();

// 3. Provider component - wraps the components we want to give access to the state
// Accepts the children, which are the nested(wrapped) components
export const AppProvider = (props) => {
	// 4. Sets up the app state. takes a reducer, and an initial state
	const [state, dispatch] = useReducer(AppReducer, initialState);

	useEffect(() => {
		localStorage.setItem('expenses', JSON.stringify(state.expenses));
	}, [state.expenses]);

	// 5. Returns our context. Pass in the values we want to expose
	return (
		<AppContext.Provider
			value={{
				expenses: state.expenses,
				budget: state.budget,
				theme: state.theme,
				dispatch,
			}}
		>
			{props.children}
		</AppContext.Provider>
	);
};