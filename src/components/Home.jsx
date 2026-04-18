import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="home-container">
            {/* 1. Hero Section */}
            <section className="hero-section text-white d-flex align-items-center mb-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 bg-dark bg-opacity-50 p-5 rounded-4">
                            <h1 className="display-3 fw-bold mb-3">Freshness <span className="text-success">Delivered</span></h1>
                            <p className="fs-4 mb-4">Get the best deals on daily essentials, fresh vegetables, and luxury beauty products.</p>
                            <Link to="/all" className="btn btn-success btn-lg px-5 py-3 rounded-pill fw-bold shadow">Shop Now</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Redesigned Category Section */}
            <section className="category-section-wrapper">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold display-6">Shop by <span className="text-success">Category</span></h2>
                        <p className="text-muted">Explore our wide range of premium products</p>
                    </div>
                    
                    <div className="row g-4 d-flex align-items-stretch justify-content-center">
                        <div className="col-md-4">
                            <Link to="/grocery" className="text-decoration-none h-100 d-block">
                                <div className="category-card shadow-sm rounded overflow-hidden bg-white border h-100">
                                    <img 
                                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80" 
                                        className="card-img-top" 
                                        alt="Groceries" 
                                        style={{height: "220px", objectFit: "cover"}}
                                    />
                                    <div className="p-4 text-center">
                                        <h3 className="text-dark fw-bold">Groceries</h3>
                                        <p className="text-muted small">Fresh fruits, veggies & daily essentials</p>
                                        <span className="btn btn-success fw-bold w-100 rounded-pill mt-2">View All</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="col-md-4">
                            <Link to="/beauty" className="text-decoration-none h-100 d-block">
                                <div className="category-card shadow-sm rounded overflow-hidden bg-white border h-100">
                                    <img 
                                        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80" 
                                        className="card-img-top" 
                                        alt="Beauty" 
                                        style={{height: "220px", objectFit: "cover"}}
                                    />
                                    <div className="p-4 text-center">
                                        <h3 className="text-dark fw-bold">Beauty</h3>
                                        <p className="text-muted small">Premium makeup & skincare products</p>
                                        <span className="btn btn-success fw-bold w-100 rounded-pill mt-2">View All</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="col-md-4">
                            <Link to="/fragrances" className="text-decoration-none h-100 d-block">
                                <div className="category-card shadow-sm rounded overflow-hidden bg-white border h-100">
                                    <img 
                                        src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80" 
                                        className="card-img-top" 
                                        alt="Fragrances" 
                                        style={{height: "220px", objectFit: "cover"}}
                                    />
                                    <div className="p-4 text-center">
                                        <h3 className="text-dark fw-bold">Fragrances</h3>
                                        <p className="text-muted small">Luxury perfumes & scents</p>
                                        <span className="btn btn-success fw-bold w-100 rounded-pill mt-2">View All</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="col-md-4">
                            <Link to="/furniture" className="text-decoration-none h-100 d-block">
                                <div className="category-card shadow-sm rounded overflow-hidden bg-white border h-100">
                                    <img 
                                        src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=500&q=80" 
                                        className="card-img-top" 
                                        alt="Furniture" 
                                        style={{height: "220px", objectFit: "cover"}}
                                    />
                                    <div className="p-4 text-center">
                                        <h3 className="text-dark fw-bold">Furniture</h3>
                                        <p className="text-muted small">Modern home & office furniture</p>
                                        <span className="btn btn-success fw-bold w-100 rounded-pill mt-2">View All</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="col-md-4">
                            <Link to="/all" className="text-decoration-none h-100 d-block">
                                <div className="category-card shadow-sm rounded overflow-hidden bg-white border h-100">
                                    <img 
                                        src="https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=500&q=80" 
                                        className="card-img-top" 
                                        alt="All Products" 
                                        style={{height: "220px", objectFit: "cover"}}
                                    />
                                    <div className="p-4 text-center">
                                        <h3 className="text-dark fw-bold">All Products</h3>
                                        <p className="text-muted small">Explore our entire collection of items</p>
                                        <span className="btn btn-success fw-bold w-100 rounded-pill mt-2">View All</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Features Section */}
            <section className="bg-light py-5">
                <div className="container">
                    <div className="row text-center g-4">
                        <div className="col-md-3">
                            <div className="p-3">
                                <i className="bi bi-truck fs-1 text-success mb-3 d-block"></i>
                                <h5 className="fw-bold">Free Delivery</h5>
                                <p className="small text-muted">For orders above ₹499</p>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="p-3">
                                <i className="bi bi-clock-history fs-1 text-success mb-3 d-block"></i>
                                <h5 className="fw-bold">Express Delivery</h5>
                                <p className="small text-muted">Delivered in 90 mins</p>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="p-3">
                                <i className="bi bi-shield-check fs-1 text-success mb-3 d-block"></i>
                                <h5 className="fw-bold">Best Quality</h5>
                                <p className="small text-muted">Handpicked fresh items</p>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="p-3">
                                <i className="bi bi-arrow-repeat fs-1 text-success mb-3 d-block"></i>
                                <h5 className="fw-bold">Easy Returns</h5>
                                <p className="small text-muted">No questions asked</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
