import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { addtoCart, incrementQuantity, decrementQuantity } from './cartSlicer';
import { showToast } from './toastSlicer';
import API_URL from '../api';

function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q")?.toLowerCase() || "";
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cartItems = useSelector((state) => state.cart.cartItems);
    const admin = localStorage.getItem("adminname");

    useEffect(() => {
        setLoading(true);
        axios.get(`${API_URL}/products`)
            .then((res) => {
                const filtered = res.data.filter(p => 
                    p.title.toLowerCase().includes(query) || 
                    p.category.toLowerCase().includes(query)
                );
                setResults(filtered);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            });
    }, [query]);

    const getCartItem = (id) => cartItems.find(item => item.id === id);

    const handleAddToCart = (p) => {
        dispatch(addtoCart(p));
        dispatch(showToast({ message: `${p.title} added to basket!` }));
    };

    if (loading) return <div className="container mt-5 text-center"><h3>Searching...</h3></div>

    return (
        <div className="container my-4">
            <h2 className='fw-bold mb-4 border-bottom pb-2'>
                Results for: <span className="text-success">"{query}"</span>
                <span className='text-muted fs-5 ms-3'>({results.length} items)</span>
            </h2>

            <div className="row g-4">
                {results.length > 0 ? (
                    results.map((p) => {
                        const itemInCart = getCartItem(p.id);
                        return (
                            <div className="col-6 col-md-4 col-lg-3" key={p.id}>
                                <div className="card h-100 product-card shadow-sm border-0 rounded-3">
                                    <div className='product-img-container cursor-pointer' onClick={() => navigate(`/product/${p.id}`)}>
                                        <img src={p.thumbnail} className='img-fluid' alt={p.title} loading="lazy" />
                                    </div>
                                    <div className="card-body p-3">
                                        <h6 className='product-title mb-2 text-dark cursor-pointer' onClick={() => navigate(`/product/${p.id}`)}>{p.title}</h6>
                                        <div className='rating-badge text-success fw-bold mb-2' style={{display:'inline-block'}}>
                                            {p.rating} <i className="bi bi-star-fill small"></i>
                                        </div>
                                        <div className='d-flex justify-content-between align-items-center mt-3'>
                                            <span className='price-text'>&#8377; {p.price}</span>
                                            {admin ? (
                                                <button className='btn btn-success btn-sm rounded-pill px-3 fw-bold shadow-sm' onClick={() => navigate(`/products?edit=${p.id}`)}>
                                                    EDIT <i className="bi bi-pencil-square ms-1"></i>
                                                </button>
                                            ) : (
                                                itemInCart ? (
                                                    <div className="btn-group btn-group-sm border border-success rounded-pill overflow-hidden">
                                                        <button className="btn btn-white border-0 px-2" onClick={() => dispatch(decrementQuantity(p.id))}>-</button>
                                                        <span className="px-2 fw-bold text-success align-self-center">{itemInCart.quantity}</span>
                                                        <button className="btn btn-white border-0 px-2" onClick={() => dispatch(incrementQuantity(p.id))}>+</button>
                                                    </div>
                                                ) : (
                                                    <button className='btn btn-success btn-sm rounded-pill px-3 fw-bold' onClick={() => handleAddToCart(p)}>
                                                        ADD <i className="bi bi-plus"></i>
                                                    </button>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                ) : (
                    <div className="text-center py-5">
                        <i className="bi bi-search text-muted" style={{fontSize: '4rem', opacity: '0.3'}}></i>
                        <h3 className="mt-3 fw-bold">No products found.</h3>
                        <p className="text-muted">Try checking your spelling or use different keywords.</p>
                        <button className="btn btn-success rounded-pill px-4 mt-2" onClick={() => navigate('/all')}>Browse All Products</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SearchResults;
