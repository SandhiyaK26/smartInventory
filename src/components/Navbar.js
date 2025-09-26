import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="header">
      <div className="app-name">Smart Inventory</div>
      <nav className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/inventory">Inventory</Link>
        <Link to="/sales">Sales</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/add-product">Add Product</Link> {/* Fixed typo */}
      </nav>
    </header>
  );
};

export default Navbar;
