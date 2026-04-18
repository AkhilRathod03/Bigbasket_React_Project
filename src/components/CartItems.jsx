import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteItem, incrementQuantity, decrementQuantity } from './cartSlicer';
import { useNavigate, Link } from 'react-router-dom';

function CartItems() {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const count = useSelector((state) => state.cart.cartCount);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    const deliveryCharges = subtotal > 500 || subtotal === 0 ? 0 : 50;
    const total = subtotal + deliveryCharges;

    return (
        <div className='container my-5'>
            <h2 className="fw-bold mb-4">Your Basket <span className="text-muted fs-5">({count} items)</span></h2>

            {cartItems.length > 0 ? (
                <div className="row g-4">
                    {/* Items List */}
                    <div className="col-lg-8">
                        <div className="cart-card shadow-sm p-4">
                            {cartItems.map((p) => (
                                <div className="row cart-item-row py-4 align-items-center" key={p.id}>
                                    <div className="col-md-2 text-center">
                                        <img src={p.thumbnail} alt="" className="img-fluid rounded border shadow-sm" style={{ maxHeight: '80px', objectFit:'contain' }} />
                                    </div>
                                    <div className="col-md-4">
                                        <small className="text-success fw-bold text-uppercase" style={{fontSize:'0.7rem'}}>{p.category}</small>
                                        <h6 className="fw-bold text-dark mb-1">{p.title}</h6>
                                        <p className="text-muted small mb-0">&#8377; {p.price} / unit</p>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="btn-group btn-group-sm border rounded-pill overflow-hidden bg-light">
                                            <button className="btn btn-light px-3 border-0" onClick={() => dispatch(decrementQuantity(p.id))}>-</button>
                                            <span className="px-3 fw-bold text-dark align-self-center bg-white">{p.quantity}</span>
                                            <button className="btn btn-light px-3 border-0" onClick={() => dispatch(incrementQuantity(p.id))}>+</button>
                                        </div>
                                    </div>
                                    <div className="col-md-2 text-end">
                                        <span className="fw-bold fs-5 text-dark">&#8377; {(p.price * p.quantity).toFixed(2)}</span>
                                    </div>
                                    <div className="col-md-1 text-end">
                                        <button className="btn btn-sm text-danger border-0" onClick={() => dispatch(deleteItem(p.id))}>
                                            <i className="bi bi-trash3 fs-5"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                            
                            <div className="mt-4">
                                <Link to="/all" className="text-success fw-bold text-decoration-none small">
                                    <i className="bi bi-arrow-left me-1"></i> Add more items
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="col-lg-4">
                        <div className="price-summary-card shadow-sm p-4">
                            <h5 className="fw-bold mb-4 border-bottom pb-3">Order Summary</h5>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Basket Subtotal</span>
                                <span className="fw-bold">&#8377; {subtotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-4">
                                <span className="text-muted">Delivery Charges</span>
                                <span className={deliveryCharges === 0 ? "text-success fw-bold" : "fw-bold"}>
                                    {deliveryCharges === 0 ? "FREE" : `₹ ${deliveryCharges.toFixed(2)}`}
                                </span>
                            </div>
                            
                            {deliveryCharges > 0 && (
                                <div className="alert alert-warning py-2 small mb-4">
                                    Add items worth <b>₹{(500 - subtotal).toFixed(2)}</b> more for FREE delivery!
                                </div>
                            )}

                            <div className="d-flex justify-content-between border-top pt-3 mb-4">
                                <h5 className="fw-bold">Total Amount</h5>
                                <h4 className="fw-bold text-success">&#8377; {total.toFixed(2)}</h4>
                            </div>

                            <button className="btn btn-success w-100 btn-lg fw-bold rounded-pill shadow-sm py-3 border-0" onClick={() => navigate('/checkout')}>
                                Checkout Securely <i className="bi bi-shield-lock-fill ms-2"></i>
                            </button>
                            
                            <p className="text-center text-muted small mt-3 mb-0">
                                <i className="bi bi-info-circle me-1"></i> Safe and Secure Payments
                            </p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-5 bg-white shadow-sm rounded-4 mt-4">
                    <div className="mb-4">
                        <i className="bi bi-basket3 text-muted" style={{ fontSize: '5rem', opacity: '0.3' }}></i>
                    </div>
                    <h3 className="fw-bold text-dark">Your basket is empty!</h3>
                    <p className="text-muted">Looks like you haven't added anything to your basket yet.</p>
                    <button className="btn btn-success btn-lg px-5 fw-bold rounded-pill mt-3 shadow-sm" onClick={() => navigate('/all')}>
                        Start Shopping
                    </button>
                </div>
            )}
        </div>
    );
}

export default CartItems;
