import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { addtoCart, incrementQuantity, decrementQuantity } from './cartSlicer'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { showToast } from './toastSlicer'
import API_URL from '../api'

function CategoryPage({ category, title }) {
    const [products, setProducts] = useState([])
    const [sortedProducts, setSortedProducts] = useState([])
    const [sortType, setSortType] = useState("default")
    
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const cartItems = useSelector((state) => state.cart.cartItems);
    const admin = localStorage.getItem("adminname");

    useEffect(() => {
        axios.get(`${API_URL}/products`)
            .then((res) => {
                const filtered = category === "all" 
                    ? res.data 
                    : res.data.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
                setProducts(filtered);
                setSortedProducts(filtered);
                setSortType("default");
            })
            .catch(() => dispatch(showToast({ message: "Error loading products!", type: "error" })))
    }, [category, dispatch])

    useEffect(() => {
        let list = [...products];
        if (sortType === "low") {
            list.sort((a, b) => a.price - b.price);
        } else if (sortType === "high") {
            list.sort((a, b) => b.price - a.price);
        }
        setSortedProducts(list);
    }, [sortType, products]);

    const getCartItem = (id) => cartItems.find(item => item.id === id);

    const handleAddToCart = (p) => {
        dispatch(addtoCart(p));
        dispatch(showToast({ message: `${p.title} added to basket!` }));
    };

    return (
        <div className='category-page-wrapper'>
            <div className='container pt-5'>
                <div className='page-header-box d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 shadow-sm'>
                    <div>
                        <h2 className='fw-bold text-dark mb-1'>{title}</h2>
                        <p className='text-muted mb-0 small'>Handpicked premium quality items just for you</p>
                    </div>
                    
                    <div className='d-flex align-items-center gap-3'>
                        <div className="d-flex align-items-center gap-2">
                            <div className="input-group input-group-sm shadow-sm rounded-pill overflow-hidden">
                                <span className="input-group-text bg-success border-success text-white px-3 border-0">
                                    <i className="bi bi-sort-down"></i>
                                </span>
                                <select 
                                    className="form-select border-0 fw-bold px-3" 
                                    value={sortType}
                                    onChange={(e) => setSortType(e.target.value)}
                                    style={{ width: '170px', cursor: 'pointer', backgroundColor: '#f8fdf5' }}
                                >
                                    <option value="default">Relevance</option>
                                    <option value="low">Price: Low to High</option>
                                    <option value="high">Price: High to Low</option>
                                </select>
                            </div>
                        </div>
                        <div className='text-end d-none d-lg-block'>
                            <span className='badge bg-success px-3 py-2 rounded-pill fw-bold shadow-sm'>
                                {products.length} Products
                            </span>
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    {sortedProducts.map((p) => {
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
                    })}
                </div>
            </div>
        </div>
    )
}

export default CategoryPage
