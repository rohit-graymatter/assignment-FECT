import React from 'react';
import { NavLink } from 'react-router-dom';
import './SideNav.css';

export default function SideNav({ isOpen, onClose }) {
  const links = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/food', label: 'Food', icon: '🍔' },
    { path: '/event', label: 'Event', icon: '🎉' },
    { path: '/cab', label: 'Cab', icon: '🚖' },
    { path: '/hotel', label: 'Hotel', icon: '🏨' },
  ];

  return (
    <aside className={`sidenav ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={onClose}>✕</button>
      <nav>
        {links.map(link => (
          <NavLink
            key={link.path}
            to={link.path}
            className="nav-link"
            onClick={onClose}
          >
            <span className="icon">{link.icon}</span> {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
