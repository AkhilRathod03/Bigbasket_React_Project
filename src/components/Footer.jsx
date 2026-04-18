import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="bg-dark text-white pt-4 pb-2 mt-5">
            <div className="container px-lg-5">
                <div className="row g-3">
                    {/* Brand Info */}
                    <div className="col-lg-4 col-md-12 text-center text-lg-start">
                        <h4 className="fw-bold mb-2 text-white">BigBasket</h4>
                        <p className="text-muted small mb-3">
                            Freshness delivered to your doorstep in Hyderabad.
                        </p>
                        <div className="d-flex justify-content-center justify-content-lg-start gap-3 fs-5 text-success mb-3">
                            <i className="bi bi-facebook cursor-pointer"></i>
                            <i className="bi bi-instagram cursor-pointer"></i>
                            <i className="bi bi-twitter-x cursor-pointer"></i>
                        </div>
                    </div>

                    {/* Quick Links & Categories Combined */}
                    <div className="col-lg-4 col-md-6">
                        <div className="row">
                            <div className="col-6 text-center text-lg-start">
                                <h6 className="fw-bold mb-3">Quick Links</h6>
                                <ul className="list-unstyled footer-links small">
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/all">Products</Link></li>
                                    <li><Link to="/grocery">Groceries</Link></li>
                                </ul>
                            </div>
                            <div className="col-6 text-center text-lg-start">
                                <h6 className="fw-bold mb-3">Support</h6>
                                <ul className="list-unstyled footer-links small">
                                    <li><Link to="/cartItems">My Basket</Link></li>
                                    <li><Link to="/login">Admin</Link></li>
                                    <li><Link to="/userLogin">Login</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="col-lg-4 col-md-6 text-center text-lg-start">
                        <h6 className="fw-bold mb-3">Contact Us</h6>
                        <div className="text-white small">
                            <p className="mb-1"><i className="bi bi-geo-alt-fill me-2 text-success"></i> Hyderabad, India</p>
                            <p className="mb-1"><i className="bi bi-telephone-fill me-2 text-success"></i> +91 9999999999</p>
                            <p className="mb-1"><i className="bi bi-envelope-fill me-2 text-success"></i> bigbasket@gmail.com</p>
                        </div>
                    </div>
                </div>
                
                <hr className="mt-3 mb-2 border-secondary opacity-25" />
                
                <div className="text-center text-white opacity-75" style={{fontSize: '0.75rem'}}>
                    <p className="mb-0">© 2025 BigBasket Clone. All Rights Reserved. Designed by Akhil Kumar.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
