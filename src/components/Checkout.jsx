import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { placeOrder } from './cartSlicer'
import { showToast } from './toastSlicer'
import QRImage from '../assets/images/Payment_QR.jpeg'

function Checkout() {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const subtotal = cartItems.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    const delivery = subtotal > 500 ? 0 : 50;
    const total = subtotal + delivery;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [paymentMode, setPaymentMode] = useState("cod");

    const handlePlaceOrder = (e) => {
        if(e) e.preventDefault();
        dispatch(placeOrder({ total }));
        dispatch(showToast({ message: "Order Placed Successfully!" }));
        navigate('/orderSuccess');
    }

    if (cartItems.length === 0) {
        navigate('/all');
        return null;
    }

    return (
        <div className="container my-5">
            <h2 className="fw-bold mb-4 text-dark"><i className="bi bi-credit-card-2-front me-2 text-success"></i>Checkout</h2>
            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="card shadow-sm border-0 rounded-4 p-4">
                        <h5 className="fw-bold mb-4 border-bottom pb-2">Shipping Address</h5>
                        <form onSubmit={handlePlaceOrder}>
                            <div className="row g-3">
                                <div className="col-md-6"><label className="small fw-bold text-muted">Full Name</label><input type="text" className="form-control" placeholder="Akhil Kumar" required /></div>
                                <div className="col-md-6"><label className="small fw-bold text-muted">Mobile Number</label><input type="text" className="form-control" placeholder="+91 99999 99999" required /></div>
                                <div className="col-12"><label className="small fw-bold text-muted">Address Details</label><input type="text" className="form-control" placeholder="Flat No, Building, Area" required /></div>
                                <div className="col-md-4"><label className="small fw-bold text-muted">City</label><input type="text" className="form-control" value="Hyderabad" readOnly /></div>
                                <div className="col-md-4"><label className="small fw-bold text-muted">State</label><input type="text" className="form-control" value="Telangana" readOnly /></div>
                                <div className="col-md-4"><label className="small fw-bold text-muted">Pincode</label><input type="text" className="form-control" placeholder="500001" required /></div>
                            </div>

                            <h5 className="fw-bold mt-5 mb-4 border-bottom pb-2">Payment Method</h5>
                            
                            {/* COD Option */}
                            <div className={`form-check border p-3 rounded-3 mb-3 cursor-pointer ${paymentMode === 'cod' ? 'bg-success bg-opacity-10 border-success' : ''}`} onClick={() => setPaymentMode('cod')}>
                                <input className="form-check-input ms-1" type="radio" name="payment" checked={paymentMode === 'cod'} readOnly />
                                <label className="form-check-label ms-4 fw-bold">Cash on Delivery (COD)</label>
                            </div>

                            {/* Online Payment Option */}
                            <div className={`form-check border p-3 rounded-3 mb-3 cursor-pointer ${paymentMode === 'online' ? 'bg-success bg-opacity-10 border-success' : ''}`} onClick={() => setPaymentMode('online')}>
                                <input className="form-check-input ms-1" type="radio" name="payment" checked={paymentMode === 'online'} readOnly />
                                <label className="form-check-label ms-4 fw-bold">Online Payment (Scan QR)</label>
                            </div>

                            {paymentMode === 'online' && (
                                <div className="text-center p-4 border rounded-4 bg-white shadow-sm mt-3">
                                    <h6 className="text-muted mb-3">Scan to Pay &#8377;{total.toFixed(2)}</h6>
                                    <img src={QRImage} alt="Payment QR" style={{ width: '220px', borderRadius: '15px' }} className="border p-2 mb-3" />
                                    <div className="alert alert-info small py-2">
                                        <i className="bi bi-info-circle me-1"></i>
                                        Note: This is a demo. Delivery will not be completed, but you can place the order.
                                    </div>
                                    <button type="button" onClick={handlePlaceOrder} className="btn btn-success px-5 fw-bold rounded-pill">
                                        Order Placed? <i className="bi bi-check2-circle ms-1"></i>
                                    </button>
                                </div>
                            )}

                            {paymentMode === 'cod' && (
                                <button type="submit" className="btn btn-success btn-lg w-100 fw-bold rounded-pill mt-4 shadow border-0 py-3">
                                    Confirm Order (₹ {total.toFixed(2)})
                                </button>
                            )}
                        </form>
                    </div>
                </div>

                {/* Right Summary */}
                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 rounded-4 p-4 bg-white sticky-top" style={{top: '100px'}}>
                        <h5 className="fw-bold mb-4 border-bottom pb-2">Final Summary</h5>
                        <div className="mb-4">
                            {cartItems.map(item => (
                                <div className="d-flex justify-content-between mb-2 small" key={item.id}>
                                    <span className="text-truncate" style={{maxWidth: '180px'}}>{item.title} (x{item.quantity})</span>
                                    <span>&#8377; {(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="d-flex justify-content-between mb-2"><span>Subtotal</span><span>&#8377; {subtotal.toFixed(2)}</span></div>
                        <div className="d-flex justify-content-between mb-4"><span>Delivery</span><span className="text-success fw-bold">{delivery === 0 ? "FREE" : `₹ ${delivery}`}</span></div>
                        <div className="d-flex justify-content-between mt-3 pt-3 border-top border-2 border-dark">
                            <h5 className="fw-bold">Total</h5>
                            <h4 className="fw-bold text-success">&#8377; {total.toFixed(2)}</h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout;
