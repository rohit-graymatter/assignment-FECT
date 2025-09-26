import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem } from '../../store/cartSlice';
import './CartDrawer.css';

export default function CartDrawer({ isOpen, onClose }) {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={onClose}>✕</button>
      <h3>Your Cart</h3>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <ul className="cart-list">
          {cartItems.map(item => (
            <li key={item.id} className="cart-item">
              <span>{item.name} ({item.category}) - ₹{item.price}</span>
              <button onClick={() => dispatch(removeItem({ id: item.id, category: item.category }))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="cart-total">Total: ₹{total}</div>
    </div>
  );
}
