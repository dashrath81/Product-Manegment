import axios from 'axios';
const API = 'http://localhost:5000';

export const fetchProducts = () => async dispatch => {
  const res = await axios.get(`${API}/products`);
  dispatch({ type: 'FETCH_PRODUCTS', payload: res.data });
};

export const fetchCategories = () => async dispatch => {
  const res = await axios.get(`${API}/categories`);
  dispatch({ type: 'FETCH_CATEGORIES', payload: res.data });
};

export const addProduct = (product) => async dispatch => {
  const res = await axios.post(`${API}/products`, product);
  dispatch({ type: 'ADD_PRODUCT', payload: res.data });
};

export const updateProduct = (product) => async dispatch => {
  const res = await axios.put(`http://localhost:5000/products/${product.id}`, product);
  dispatch({ type: 'UPDATE_PRODUCT', payload: res.data });
};

export const addCategory = (name) => async dispatch => {
  const res = await axios.post(`${API}/categories`, { name });
  dispatch(fetchCategories(res.data)); 
};

export const deleteProduct = (id) => async dispatch => {
  await axios.delete(`${API}/products/${id}`);
  dispatch({ type: 'DELETE_PRODUCT', payload: id });
};
