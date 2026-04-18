import React from 'react'
import { useNavigate } from 'react-router-dom'

function OrderSuccess() {
    const navigate = useNavigate();
    return (
        <div className="container text-center my-5 py-5">
            <div className="mb-4 animate-bounce">
                <i className="bi bi-check-circle-fill text-success" style={{fontSize: '6rem'}}></i>
            </div>
            <h1 className="fw-bold display-4">Order Placed!</h1>
            <p className="text-muted fs-4">Your basket is on its way.</p>
            <div className="alert alert-success d-inline-block px-5 rounded-pill">
                <i className="bi bi-geo-alt-fill me-2"></i> Delivering to <b>Hyderabad</b>
            </div>
            <p className="text-muted mt-3">You will receive a confirmation call shortly from our team.</p>
            <button className="btn btn-success btn-lg rounded-pill px-5 fw-bold mt-4 shadow border-0 py-3" onClick={() => navigate('/')}>
                Back to Shopping
            </button>
        </div>
    )
}

export default OrderSuccess;
