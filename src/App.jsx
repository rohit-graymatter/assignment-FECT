import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import TopBar from './components/layout/TopBar.jsx';
import SideNav from './components/layout/SideNav.jsx';
import CartDrawer from './components/layout/CartDrawer.jsx';
import ProtectedRoute from './components/shared/ProtectedRoute.jsx';

import Login from './pages/Login/Login.jsx';
import Home from './pages/Home/Home.jsx';
import Food from './pages/Food/Food.jsx';
import Event from './pages/Event/Event.jsx';
import Cab from './pages/Cab/Cab.jsx';
import Hotel from './pages/Hotel/Hotel.jsx';

export default function App() {
  const isLoggedIn = useSelector((state) => state.user.loggedIn);
  const [navOpen, setNavOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="app-container">
      {isLoggedIn && (
        <>
          <TopBar
            onMenuClick={() => setNavOpen((prev) => !prev)}
            onCartClick={() => setCartOpen((prev) => !prev)}
          />
          <SideNav isOpen={navOpen} onClose={() => setNavOpen(false)} />
          <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        </>
      )}

      <main className="app-main">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/food" element={<ProtectedRoute><Food /></ProtectedRoute>} />
          <Route path="/event" element={<ProtectedRoute><Event /></ProtectedRoute>} />
          <Route path="/cab" element={<ProtectedRoute><Cab /></ProtectedRoute>} />
          <Route path="/hotel" element={<ProtectedRoute><Hotel /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}
