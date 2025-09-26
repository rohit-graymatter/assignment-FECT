import React from 'react';
import { useSelector } from 'react-redux';
import './Home.css';

export default function Home() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalValue = cartItems.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="home-container">
      <h1 className="home-title">Dashboard</h1>
      <div className="home-summary">
        <p>Total Orders: <strong>{cartItems.length}</strong></p>
        <p>Total Order Value: <strong>₹{totalValue}</strong></p>
      </div>

      <div className="home-list">
        <h2>Items in Cart</h2>
        {cartItems.length === 0 && <p>No items added yet.</p>}
        <ul>
          {cartItems.map(item => (
            <li key={item.id}>
              {item.name} — ₹{item.price} ({item.category})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
