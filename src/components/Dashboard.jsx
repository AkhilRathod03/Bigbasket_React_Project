import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { showToast } from './toastSlicer'
import API_URL from '../api'

function Dashboard() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        categories: {}
    })
    
    const orderHistory = useSelector((state) => state.cart.orderHistory);

    const [form, setForm] = useState({
        id: "",
        title: "",
        category: "groceries",
        price: "",
        thumbnail: "",
        description: "Premium quality product from BigBasket.",
        rating: "4.5"
    })

    useEffect(() => {
        const loggedAdmin = localStorage.getItem("adminname")
        if (!loggedAdmin) {
            dispatch(showToast({ message: "Access Denied! Admins Only.", type: "error" }))
            navigate("/login");
            return;
        }

        // Fetch Stats
        axios.get(`${API_URL}/products`)
            .then(res => {
                const products = res.data;
                const catCount = products.reduce((acc, p) => {
                    const cat = p.category.toLowerCase();
                    acc[cat] = (acc[cat] || 0) + 1;
                    return acc;
                }, {});
                
                setStats({
                    totalProducts: products.length,
                    totalOrders: orderHistory.length,
                    categories: catCount
                });
            })
            .catch(() => console.log("Error fetching stats"));

    }, [navigate, dispatch, orderHistory]);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault()
        axios.post(`${API_URL}/products`, form)
            .then(() => {
                dispatch(showToast({ message: "Product added successfully!" }))
                navigate("/products")
            })
            .catch(() => dispatch(showToast({ message: "Error adding product. Check ID uniqueness.", type: "error" })));
    }

    return (
        <div className='dashboard-wrapper'>
            <div className="container" style={{maxWidth: '1000px'}}>
                
                {/* 1. Statistics Cards */}
                <div className="row g-3 mb-5">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white border-start border-5 border-success">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted text-uppercase fw-bold small">Total Products</h6>
                                    <h2 className="fw-bold mb-0 text-dark">{stats.totalProducts}</h2>
                                </div>
                                <i className="bi bi-box-seam fs-1 text-success opacity-25"></i>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white border-start border-5 border-primary">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted text-uppercase fw-bold small">Total Orders</h6>
                                    <h2 className="fw-bold mb-0 text-dark">{stats.totalOrders}</h2>
                                </div>
                                <i className="bi bi-receipt fs-1 text-primary opacity-25"></i>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white border-start border-5 border-warning">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted text-uppercase fw-bold small">Active Categories</h6>
                                    <h2 className="fw-bold mb-0 text-dark">{Object.keys(stats.categories).length}</h2>
                                </div>
                                <i className="bi bi-grid-fill fs-1 text-warning opacity-25"></i>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Main Action Card */}
                <div className="dashboard-card border-0 shadow-lg">
                    <div className="dashboard-header-minimal d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center gap-3">
                            <div className="text-success fs-2">
                                <i className="bi bi-plus-circle-fill"></i>
                            </div>
                            <div>
                                <h3 className="mb-0 fw-bold text-dark">Add New Product</h3>
                                <p className="mb-0 text-muted small">Expand your store catalog here</p>
                            </div>
                        </div>
                        <Link to="/products" className="btn btn-outline-success fw-bold px-3 rounded-pill" style={{paddingTop: '7px', paddingBottom: '7px'}}>
                            <i className="bi bi-box-seam me-1 small"></i> Inventory
                        </Link>
                    </div>

                    <div className="p-4 p-lg-5">
                        <form onSubmit={handleSubmit}>
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label-custom">Product ID</label>
                                        <div className="auth-input-group m-0">
                                            <i className="bi bi-hash"></i>
                                            <input type="text" placeholder='e.g. 101' name='id' onChange={handleChange} value={form.id} className="form-control auth-input" required />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label-custom">Product Title</label>
                                        <div className="auth-input-group m-0">
                                            <i className="bi bi-tag-fill"></i>
                                            <input type="text" placeholder='Enter product name' name='title' onChange={handleChange} value={form.title} className="form-control auth-input" required />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label-custom">Category</label>
                                        <div className="auth-input-group m-0">
                                            <i className="bi bi-grid-fill"></i>
                                            <select name="category" className="form-select auth-input" style={{paddingLeft: '45px'}} onChange={handleChange} value={form.category}>
                                                <option value="groceries">Groceries</option>
                                                <option value="beauty">Beauty</option>
                                                <option value="fragrances">Fragrances</option>
                                                <option value="furniture">Furniture</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label-custom">Price (₹)</label>
                                        <div className="auth-input-group m-0">
                                            <i className="bi bi-currency-rupee"></i>
                                            <input type="number" placeholder='0.00' name='price' onChange={handleChange} value={form.price} className="form-control auth-input" required />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label-custom">Image URL</label>
                                        <div className="auth-input-group m-0">
                                            <i className="bi bi-image-fill"></i>
                                            <input type="text" placeholder='https://...' name='thumbnail' onChange={handleChange} value={form.thumbnail} className="form-control auth-input" required />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label-custom">Rating (1-5)</label>
                                        <div className="auth-input-group m-0">
                                            <i className="bi bi-star-fill"></i>
                                            <input type="text" name="rating" className="form-control auth-input" onChange={handleChange} value={form.rating} placeholder="4.5" />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="col-12 text-end mt-4 border-top pt-4">
                                    <button type="submit" className="btn btn-success btn-lg px-5 fw-bold shadow-sm rounded-pill">
                                        <i className="bi bi-cloud-upload me-2"></i>Publish to Store
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
