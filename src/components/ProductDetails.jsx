import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addtoCart, incrementQuantity, decrementQuantity } from './cartSlicer'
import { showToast } from './toastSlicer'
import API_URL from '../api'

function ProductDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [product, setProduct] = useState(null)
    const cartItems = useSelector((state) => state.cart.cartItems)

    useEffect(() => {
        axios.get(`${API_URL}/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(() => navigate('/'))
    }, [id, navigate])

    if (!product) return <div className="container mt-5 text-center"><h3>Loading...</h3></div>

    const itemInCart = cartItems.find(item => item.id === product.id)

    return (
        <div className="container my-5">
            <button className="btn btn-link text-success text-decoration-none fw-bold mb-4" onClick={() => navigate(-1)}>
                <i className="bi bi-arrow-left me-2"></i> Back
            </button>
            
            <div className="row g-5">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 rounded-4 overflow-hidden p-4">
                        <img src={product.thumbnail} className="img-fluid" alt={product.title} style={{maxHeight:'400px', objectFit:'contain', width:'100%'}} />
                    </div>
                </div>
                <div className="col-md-6">
                    <small className="text-success text-uppercase fw-bold">{product.category}</small>
                    <h1 className="fw-bold text-dark mt-2">{product.title}</h1>
                    <div className="rating-badge text-success fw-bold fs-5 mb-4">
                        {product.rating} <i className="bi bi-star-fill small"></i>
                    </div>
                    
                    <h3 className="text-success fw-bold mb-4">&#8377; {product.price}</h3>
                    
                    <div className="card bg-light border-0 p-4 rounded-4 mb-4">
                        <h6 className="fw-bold">Description</h6>
                        <p className="text-muted mb-0">{product.description || "Premium quality product selection from BigBasket. Freshness and quality guaranteed."}</p>
                    </div>

                    <div className="d-flex gap-3 align-items-center">
                        {itemInCart ? (
                            <div className="btn-group border border-success rounded-pill overflow-hidden bg-white p-1 shadow-sm">
                                <button className="btn btn-white px-3 border-0" onClick={() => dispatch(decrementQuantity(product.id))}>-</button>
                                <span className="px-4 fw-bold text-success align-self-center">{itemInCart.quantity}</span>
                                <button className="btn btn-white px-3 border-0" onClick={() => dispatch(incrementQuantity(product.id))}>+</button>
                            </div>
                        ) : (
                            <button className="btn btn-success btn-lg px-5 rounded-pill fw-bold shadow" onClick={() => {
                                dispatch(addtoCart(product));
                                dispatch(showToast({ message: "Added to Basket!" }));
                            }}>
                                ADD TO BASKET
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails
