import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { showToast } from './toastSlicer'
import { clearCart } from './cartSlicer'

function Header() {
    const count = useSelector((state) => state.cart.cartCount)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [searchTerm, setSearchTerm] = useState("");
    const [showMobileSearch, setShowMobileSearch] = useState(false);

    const admin = localStorage.getItem("adminname");
    const user = JSON.parse(localStorage.getItem("user"));

    function handleLogout() {
        localStorage.clear();
        dispatch(clearCart());
        dispatch(showToast({ message: "Logged out Successfully!" }))
        navigate('/');
    }

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search?q=${searchTerm}`);
            setSearchTerm("");
            setShowMobileSearch(false);
        }
    }

    const handleCartClick = () => {
        if (!user) {
            dispatch(showToast({ message: "User not logged in! Please login.", type: "error" }));
            navigate('/userLogin', { state: { from: '/cartItems' } });
        } else {
            navigate('/cartItems');
        }
    }

    return (
        <>
            <header className='main-header sticky-top py-2 px-lg-5 px-3'>
                <div className='container-fluid d-flex align-items-center justify-content-between gap-2 gap-md-4'>
                    
                    {/* 1. Logo */}
                    <div className='d-flex align-items-center cursor-pointer logo-container-fix border-0' onClick={() => navigate('/')}>
                        <span className='text-danger fw-bold fs-3'>Big</span>
                        <span className='fw-medium fs-4 text-dark'>Basket</span>
                    </div>

                    {/* 2. Desktop Search */}
                    <form onSubmit={handleSearch} className='search-wrapper d-none d-md-block flex-grow-1'>
                        <div className='search-pill d-flex align-items-center'>
                            <input type="text" className='search-input flex-grow-1' placeholder='Search for products...' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                            <button type="submit" className='search-btn btn btn-success d-flex align-items-center justify-content-center' style={{borderRadius: '50%', width: '35px', height: '35px', padding:'0', marginRight:'4px'}}>
                                <i className="bi bi-search text-white fw-bold" style={{fontSize:'0.8rem'}}></i>
                            </button>
                        </div>
                    </form>

                    {/* 3. Actions */}
                    <div className='d-flex align-items-center gap-1 gap-md-3'>
                        <button className="btn d-md-none text-dark fs-4" onClick={() => setShowMobileSearch(!showMobileSearch)}>
                            <i className={`bi ${showMobileSearch ? 'bi-x-lg' : 'bi-search'}`}></i>
                        </button>

                        {admin ? (
                            <button className='btn btn-danger btn-sm fw-bold rounded-pill px-3 shadow-sm' onClick={handleLogout}>
                                Logout <i className="bi bi-box-arrow-right ms-1"></i>
                            </button>
                        ) : (
                            <div className="d-flex align-items-center gap-2">
                                {user ? (
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="dropdown">
                                            <button className="btn action-icon-btn fw-bold d-flex align-items-center gap-1 text-success border-0 px-2" data-bs-toggle="dropdown">
                                                <i className="bi bi-person-circle fs-4"></i>
                                                <span className="d-none d-lg-inline">Hi, {user.username}</span>
                                            </button>
                                            <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
                                                <li><button className="dropdown-item py-2 text-danger fw-bold" onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i>Logout</button></li>
                                            </ul>
                                        </div>
                                        {/* User Logout Button RESTORED */}
                                        <button className='btn btn-outline-danger btn-sm fw-bold rounded-pill px-3 shadow-sm d-none d-md-inline-flex align-items-center' onClick={handleLogout}>
                                            Logout <i className="bi bi-box-arrow-right ms-1"></i>
                                        </button>
                                    </div>
                                ) : (
                                    <div className='d-flex align-items-center'>
                                        <Link to="/login" className="action-icon-btn text-success fw-bold d-flex align-items-center gap-1 px-2 border-0">
                                            <i className="bi bi-person-lock fs-4"></i>
                                            <span className="d-none d-md-inline">Admin</span>
                                        </Link>
                                        <div className="header-divider mx-1"></div>
                                        <Link to="/userLogin" className="action-icon-btn fw-bold d-flex align-items-center gap-1 text-success px-2 border-0">
                                            <i className="bi bi-person fs-4"></i>
                                            <span className="d-none d-md-inline">User Login / SignUp</span>
                                        </Link>                                    </div>
                                )}

                                <div onClick={handleCartClick} className='action-icon-btn position-relative d-flex align-items-center gap-1 cursor-pointer px-2'>
                                    <i className="bi bi-basket3 fs-4 text-success"></i>
                                    <div className="d-none d-lg-block text-start" style={{lineHeight: '1'}}>
                                        <small className="text-muted" style={{fontSize: '0.7rem'}}>My Basket</small>
                                        <div className="fw-bold" style={{fontSize: '0.9rem'}}>{count} items</div>
                                    </div>
                                    <span className='badge cart-count-badge position-absolute top-0 start-50 translate-middle-x rounded-pill d-lg-none'>
                                        {count}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {showMobileSearch && (
                    <div className="d-md-none mt-2 animate-fade-in">
                        <form onSubmit={handleSearch} className='search-pill d-flex align-items-center bg-light'>
                            <input type="text" autoFocus className='search-input flex-grow-1' placeholder='Search products...' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                            <button type="submit" className='btn btn-success rounded-circle p-2 me-1'>
                                <i className="bi bi-search text-white"></i>
                            </button>
                        </form>
                    </div>
                )}
            </header>
        </>
    )
}

export default Header
