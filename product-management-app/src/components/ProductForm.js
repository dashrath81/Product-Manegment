import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, fetchCategories, addCategory } from '../redux/actions';

function ProductForm() {
  const dispatch = useDispatch();
  const categories = useSelector(state => state.categories);

  const [form, setForm] = useState({
    title: '',
    price: '',
    image: '',
    category: ''
  });

  const [newCategory, setNewCategory] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalCategory = newCategory || form.category;

    if (!form.title || !form.price || !form.image || !finalCategory) {
      alert('Please fill in all fields');
      return;
    }

    const newProduct = {
      ...form,
      category: finalCategory,
      price: parseFloat(form.price)
    };

    dispatch(addProduct(newProduct));

    if (newCategory) {
      dispatch(addCategory(newCategory));
    }

    setForm({ title: '', price: '', image: '', category: '' });
    setNewCategory('');
    alert('✅ Product added successfully!');
  };

  return (
    <div className="container mt-4">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          className="form-control mb-3"
          placeholder="Product Title"
          value={form.title}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          className="form-control mb-3"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image"
          className="form-control mb-3"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />

        <select
          className="form-select mb-3"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Existing Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>{cat.name}</option>
          ))}
        </select>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Or Add New Category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />

        <button type="submit" className="btn btn-primary">Add Product</button>
      </form>
    </div>
  );
}

export default ProductForm;
