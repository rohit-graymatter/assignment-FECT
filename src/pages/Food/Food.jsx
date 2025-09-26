import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from '../../store/cartSlice';
import { addItem as addFood, deleteItem as deleteFood } from '../../store/itemsSlice';
import './Food.css';

export default function Food() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.user.role);
  const foodItems = useSelector((state) => state.items.food);
  const cartItems = useSelector((state) => state.cart.items);
  const [newFood, setNewFood] = useState({ name: '', price: '' });

  const handleAdd = (item) => {
    dispatch(addItem({ ...item, category: 'food' }));
  };

  const handleRemove = (id) => {
    dispatch(removeItem({ id, category: 'food' }));
  };

  const handleAdminAdd = (e) => {
    e.preventDefault();
    if (!newFood.name || !newFood.price) return;
    const id = Date.now();
    dispatch(addFood({ category: 'food', item: { id, name: newFood.name, price: parseFloat(newFood.price) } }));
    setNewFood({ name: '', price: '' });
  };

  const handleDelete = (id) => {
    dispatch(deleteFood({ category: 'food', id }));
  };

  return (
    <div className="food-container">
      <h2 className="food-title">Food Menu</h2>
      <div className="food-grid">
        {foodItems.map(item => {
          const inCart = cartItems.some(c => c.id === item.id && c.category === 'food');
          return (
            <div className="food-card" key={item.id}>
              <img src="/src/assets/img1.jpg" alt={item.name} className="food-img" />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              {inCart ? (
                <button className="remove-btn" onClick={() => handleRemove(item.id)}>Remove</button>
              ) : (
                <button className="add-btn" onClick={() => handleAdd(item)}>Add</button>
              )}
              {role === 'admin' && (
                <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
              )}
            </div>
          );
        })}
      </div>

      {role === 'admin' && (
        <form className="food-admin-form" onSubmit={handleAdminAdd}>
          <h3>Add New Food Item</h3>
          <input
            type="text"
            placeholder="Name"
            value={newFood.name}
            onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price"
            value={newFood.price}
            onChange={(e) => setNewFood({ ...newFood, price: e.target.value })}
          />
          <button type="submit">Add Food</button>
        </form>
      )}
    </div>
  );
}
