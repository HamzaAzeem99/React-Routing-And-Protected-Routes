import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./Admin.css";

function Admin() {
  return (
    <div className="admin-container">
      <aside className="sidebar">
        <h2>Admin Panel</h2>

        <nav>
          <Link to="product" className="nav-link">
            Products
          </Link>
          <Link to="category" className="nav-link">
            Category
          </Link>
        </nav>
      </aside>

      <main className="content">
        <h1>Dashboard</h1>
        <p>Welcome to the Admin Dashboard.</p>

        <Outlet />
      </main>
    </div>
  );
}

export default Admin;