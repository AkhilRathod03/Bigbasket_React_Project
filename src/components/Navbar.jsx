import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
    const location = useLocation();
    const admin = localStorage.getItem("adminname");
    const user = localStorage.getItem("user"); // Check if user is logged in

    const isActive = (path) => location.pathname === path ? "nav-active" : "";

    return (
        <nav className="navbar navbar-expand-lg secondary-nav shadow-sm py-0">
            <div className="container-fluid px-lg-5">
                <button className="navbar-toggler border-0 text-white" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <i className="bi bi-list fs-2"></i>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav gap-lg-3 flex-grow-1">
                        <li className="nav-item">
                            <Link className={`nav-link secondary-link ${isActive('/')}`} to="/"><i className="bi bi-house-door me-1"></i> Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link secondary-link ${isActive('/all')}`} to="/all"><i className="bi bi-grid me-1"></i> All Products</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link secondary-link ${isActive('/grocery')}`} to="/grocery"><i className="bi bi-basket me-1"></i> Grocery</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link secondary-link ${isActive('/beauty')}`} to="/beauty"><i className="bi bi-stars me-1"></i> Beauty</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link secondary-link ${isActive('/fragrances')}`} to="/fragrances"><i className="bi bi-flower1 me-1"></i> Fragrances</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link secondary-link ${isActive('/furniture')}`} to="/furniture"><i className="bi bi-lamp me-1"></i> Furniture</Link>
                        </li>
                        
                        {/* NEW: My Orders Link for Users */}
                        {user && !admin && (
                            <li className="nav-item">
                                <Link className={`nav-link secondary-link ${isActive('/orderHistory')}`} to="/orderHistory">
                                    <i className="bi bi-clock-history me-1"></i> My Orders
                                </Link>
                            </li>
                        )}
                    </ul>
                    
                    {admin && (
                        <div className="ms-auto py-2 d-flex gap-2">
                            <Link to="/products" className="btn btn-outline-light fw-bold btn-sm rounded-pill px-3 shadow-sm">
                                <i className="bi bi-box-seam me-1"></i> Inventory
                            </Link>
                            <Link to="/dashboard" className="btn btn-warning fw-bold btn-sm rounded-pill px-3 shadow-sm border-0">
                                <i className="bi bi-speedometer2 me-1"></i> Dashboard
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
