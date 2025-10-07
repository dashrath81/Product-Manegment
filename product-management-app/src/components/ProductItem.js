import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteProduct, updateProduct } from '../redux/actions';

function ProductItem({ product }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm(`Delete "${product.title}"?`)) {
      dispatch(deleteProduct(product.id));
      alert('Product deleted successfully!');
    }
  };

  const handleUpdate = () => {
    const updated = { ...product, price: product.price + 100 };
    dispatch(updateProduct(updated));
    alert('Price updated successfully!');
  };

  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100">
        <img
          src={product.image}
          className="card-img-top"
          alt={product.title}
          style={{
            height: '200px',
            width: '100%',
            objectFit: 'contain',
            backgroundColor: '#f8f9fa',
            padding: '10px'
          }}
        />
        <div className="card-body text-center">
          <h5>{product.title}</h5>
          <p>₹{product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <button className="btn btn-warning me-2" onClick={handleUpdate}>Update Price</button>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
