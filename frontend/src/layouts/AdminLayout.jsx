import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import AdminLogin from '../pages/AdminLogin';

export default function AdminLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check local storage for token on mount
    const token = localStorage.getItem('admin_token');
    if (token === 'appointmate-secure-token-xyz789') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  // If not authenticated, lock down the route by showing the Login component,
  // preventing the `<Outlet />` (which contains AdminDashboard) from rendering.
  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
  }

  // If authenticated, we render the layout!
  return (
    <div className="relative">
      <Outlet />
    </div>
  );
}
