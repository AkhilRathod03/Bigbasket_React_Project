import axios from 'axios'
import API_URL from '../api'
import React, { useEffect, useState } from 'react'
import { addtoCart, incrementQuantity, decrementQuantity } from './cartSlicer'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { showToast } from './toastSlicer'

function Grocery() {
    const [products, setProducts] = useState([])
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const cartItems = useSelector((state) => state.cart.cartItems);
    const admin = localStorage.getItem("adminname");

    useEffect(() => {
        axios.get(`${API_URL}/products`)
            .then((res) => {
                const filtered = res.data.filter(p => p.category.toLowerCase() === 'groceries' || p.category.toLowerCase() === 'grocery');
                setProducts(filtered);
            })
            .catch((error) => console.log(error))
    }, [])

    const getCartItem = (id) => cartItems.find(item => item.id === id);

    const handleAddToCart = (p) => {
        dispatch(addtoCart(p));
        dispatch(showToast({ message: `${p.title} added to basket!` }));
    };

    return (
        <div className='container my-4'>
            <div className='d-flex justify-content-between align-items-center mb-4 border-bottom pb-2'>
                <h2 className='fw-bold text-success'>Fresh Groceries <span className='text-muted fs-5'>({products.length} items)</span></h2>
            </div>
            <div className="row g-4">
                {products.map((p) => {
                    const itemInCart = getCartItem(p.id);
                    return (
                        <div className="col-6 col-md-4 col-lg-3" key={p.id}>
                            <div className="card h-100 product-card shadow-sm border-0 rounded-3">
                                <div className='product-img-container'>
                                    <img src={p.thumbnail} className='img-fluid' alt={p.title} loading="lazy" />
                                </div>
                                <div className="card-body p-3">
                                    <h6 className='product-title mb-2 text-dark'>{p.title}</h6>
                                    <div className='rating-badge text-success fw-bold mb-2' style={{display:'inline-block'}}>
                                        {p.rating} <i className="bi bi-star-fill small"></i>
                                    </div>
                                    <div className='d-flex justify-content-between align-items-center mt-3'>
                                        <span className='price-text text-success'>&#8377; {p.price}</span>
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
                })}
            </div>
        </div>
    )
}

export default Grocery
