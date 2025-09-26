import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from '../../store/cartSlice';
import { addItem as addHotel, updateItem as updateHotel, deleteItem as deleteHotel } from '../../store/itemsSlice';
import './Hotel.css';

export default function Hotel() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.user.role);
  const hotelItems = useSelector((state) => state.items.hotel);
  const cartItems = useSelector((state) => state.cart.items);
  const [newHotel, setNewHotel] = useState({ name: '', price: '' });

  const handleAddToCart = (item) => {
    dispatch(addItem({ ...item, category: 'hotel' }));
  };

  const handleRemoveFromCart = (id) => {
    dispatch(removeItem({ id, category: 'hotel' }));
  };

  const handleAdminAdd = (e) => {
    e.preventDefault();
    if (!newHotel.name || !newHotel.price) return;
    const id = Date.now();
    dispatch(addHotel({ category: 'hotel', item: { id, name: newHotel.name, price: parseFloat(newHotel.price) } }));
    setNewHotel({ name: '', price: '' });
  };

  const handleDelete = (id) => {
    dispatch(deleteHotel({ category: 'hotel', id }));
  };

  return (
    <div className="hotel-container">
      <h2 className="hotel-title">Hotels</h2>
      <div className="hotel-grid">
        {hotelItems.map(item => {
          const inCart = cartItems.some(c => c.id === item.id && c.category === 'hotel');
          return (
            <div className="hotel-card" key={item.id}>
              <img src="/src/assets/img1.jpg" alt={item.name} className="hotel-img" />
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
        <form className="hotel-admin-form" onSubmit={handleAdminAdd}>
          <h3>Add New Hotel</h3>
          <input
            type="text"
            placeholder="Hotel Name"
            value={newHotel.name}
            onChange={(e) => setNewHotel({ ...newHotel, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price"
            value={newHotel.price}
            onChange={(e) => setNewHotel({ ...newHotel, price: e.target.value })}
          />
          <button type="submit">Add Hotel</button>
        </form>
      )}
    </div>
  );
}
