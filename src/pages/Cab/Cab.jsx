import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from '../../store/cartSlice';
import { addItem as addCab, deleteItem as deleteCab } from '../../store/itemsSlice';

import './Cab.css';

export default function Cab() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.user.role);
  const cabItems = useSelector((state) => state.items.cab);
  const cartItems = useSelector((state) => state.cart.items);
  const [newCab, setNewCab] = useState({ name: '', price: '' });

  const handleAddToCart = (item) => {
    dispatch(addItem({ ...item, category: 'cab' }));
  };

  const handleRemoveFromCart = (id) => {
    dispatch(removeItem({ id, category: 'cab' }));
  };

  const handleAdminAdd = (e) => {
    e.preventDefault();
    if (!newCab.name || !newCab.price) return;
    const id = Date.now();
    dispatch(addCab({ category: 'cab', item: { id, name: newCab.name, price: parseFloat(newCab.price) } }));
    setNewCab({ name: '', price: '' });
  };

  const handleDelete = (id) => {
    dispatch(deleteCab({ category: 'cab', id }));
  };

  return (
    <div className="cab-container">
      <h2 className="cab-title">Book a Cab</h2>
      <div className="cab-grid">
        {cabItems.map(item => {
          const inCart = cartItems.some(c => c.id === item.id && c.category === 'cab');
          return (
            <div className="cab-card" key={item.id}>
              <img src="/src/assets/img1.jpg" alt={item.name} className="cab-img" />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              {inCart ? (
                <button className="remove-btn" onClick={() => handleRemoveFromCart(item.id)}>Remove</button>
              ) : (
                <button className="add-btn" onClick={() => handleAddToCart(item)}>Add</button>
              )}
              {role === 'admin' && (
                <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
              )}
            </div>
          );
        })}
      </div>

      {role === 'admin' && (
        <form className="cab-admin-form" onSubmit={handleAdminAdd}>
          <h3>Add New Cab</h3>
          <input
            type="text"
            placeholder="Cab Name"
            value={newCab.name}
            onChange={(e) => setNewCab({ ...newCab, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price"
            value={newCab.price}
            onChange={(e) => setNewCab({ ...newCab, price: e.target.value })}
          />
          <button type="submit">Add Cab</button>
        </form>
      )}
    </div>
  );
}
