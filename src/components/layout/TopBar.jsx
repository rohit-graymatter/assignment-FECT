import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../store/userSlice';
import './TopBar.css';

export default function TopBar({ onMenuClick, onCartClick }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const cartCount = useSelector((state) => state.cart.items.length);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="topbar">
      <button className="menu-btn" onClick={onMenuClick}>
        &#9776; {/* hamburger icon */}
      </button>
      <div className="topbar-summary">
        <span>{user.username || 'Guest'}</span>
        <span>{user.email}</span>
        <span className="role">{user.role}</span>
      </div>
      <div className="topbar-actions">
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
        <button className="cart-btn" onClick={onCartClick}>
          🛒<span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
