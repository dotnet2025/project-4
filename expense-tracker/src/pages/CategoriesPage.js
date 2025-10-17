import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { v4 as uuidv4 } from 'uuid';
import EditCategoryForm from '../components/EditCategoryForm';

const CategoriesPage = () => {
  const { categories, dispatch } = useContext(AppContext);
  const [newCategory, setNewCategory] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (newCategory.trim() === '') return;
    dispatch({
      type: 'ADD_CATEGORY',
      payload: { id: uuidv4(), name: newCategory },
    });
    setNewCategory('');
  };

  const handleDeleteCategory = (id) => {
    dispatch({
      type: 'DELETE_CATEGORY',
      payload: id,
    });
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
  };

  const handleCloseEdit = () => {
    setEditingCategory(null);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <div className="mb-4">
        <form onSubmit={handleAddCategory} className="flex items-center">
          <input
            type="text"
            className="form-control"
            placeholder="New category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button type="submit" className="ml-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
            Add
          </button>
        </form>
      </div>
      <ul className="list-group">
        {categories.map((category) => (
          <li key={category.id} className="list-group-item d-flex justify-content-between align-items-center">
            {category.name}
            <div>
              <button
                onClick={() => handleEditCategory(category)}
                className="btn btn-primary btn-sm mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteCategory(category.id)}
                className="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      {editingCategory && (
        <EditCategoryForm
          category={editingCategory}
          handleClose={handleCloseEdit}
        />
      )}
    </div>
  );
};

export default CategoriesPage;