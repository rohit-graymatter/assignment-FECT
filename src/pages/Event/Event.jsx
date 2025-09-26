import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from '../../store/cartSlice';
import { addItem as addEvent, deleteItem as deleteEvent } from '../../store/itemsSlice';
import './Event.css';

export default function Event() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.user.role);
  const eventItems = useSelector((state) => state.items.event);
  const cartItems = useSelector((state) => state.cart.items);
  const [newEvent, setNewEvent] = useState({ name: '', price: '' });

  const handleAdd = (item) => {
    dispatch(addItem({ ...item, category: 'event' }));
  };

  const handleRemove = (id) => {
    dispatch(removeItem({ id, category: 'event' }));
  };

  const handleAdminAdd = (e) => {
    e.preventDefault();
    if (!newEvent.name || !newEvent.price) return;
    const id = Date.now();
    dispatch(addEvent({ category: 'event', item: { id, name: newEvent.name, price: parseFloat(newEvent.price) } }));
    setNewEvent({ name: '', price: '' });
  };

  const handleDelete = (id) => {
    dispatch(deleteEvent({ category: 'event', id }));
  };

  return (
    <div className="event-container">
      <h2 className="event-title">Events & Shows</h2>
      <div className="event-grid">
        {eventItems.map(item => {
          const inCart = cartItems.some(c => c.id === item.id && c.category === 'event');
          return (
            <div className="event-card" key={item.id}>
              <img src="/src/assets/img1.jpg" alt={item.name} className="event-img" />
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
        <form className="event-admin-form" onSubmit={handleAdminAdd}>
          <h3>Add New Event</h3>
          <input
            type="text"
            placeholder="Event Name"
            value={newEvent.name}
            onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price"
            value={newEvent.price}
            onChange={(e) => setNewEvent({ ...newEvent, price: e.target.value })}
          />
          <button type="submit">Add Event</button>
        </form>
      )}
    </div>
  );
}
