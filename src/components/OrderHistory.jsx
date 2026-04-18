import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function OrderHistory() {
    const history = useSelector((state) => state.cart.orderHistory);
    const navigate = useNavigate();

    return (
        <div className="container my-5" style={{ minHeight: '60vh' }}>
            <h2 className="fw-bold mb-4 text-dark"><i className="bi bi-clock-history me-2 text-success"></i>Your Order History</h2>
            
            {history.length > 0 ? (
                <div className="row g-4">
                    {history.map((order) => (
                        <div className="col-12" key={order.id}>
                            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                                <div className="card-header bg-light d-flex justify-content-between align-items-center py-3 px-4">
                                    <div>
                                        <small className="text-muted text-uppercase fw-bold d-block" style={{fontSize:'0.7rem'}}>Order Placed</small>
                                        <span className="fw-bold">{order.date}</span>
                                    </div>
                                    <div className="text-end">
                                        <small className="text-muted text-uppercase fw-bold d-block" style={{fontSize:'0.7rem'}}>Total Amount</small>
                                        <span className="fw-bold text-success">&#8377; {order.total.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="card-body p-4">
                                    <h6 className="fw-bold mb-3">Items Ordered:</h6>
                                    <div className="row g-3">
                                        {order.items.map(item => (
                                            <div className="col-md-6 col-lg-4" key={item.id}>
                                                <div className="d-flex align-items-center gap-3 border rounded-3 p-2 bg-light bg-opacity-50">
                                                    <img src={item.thumbnail} width="50" height="50" className="rounded border bg-white" style={{objectFit:'contain'}} alt="" />
                                                    <div className="text-truncate">
                                                        <div className="fw-bold small text-dark text-truncate" style={{maxWidth:'150px'}}>{item.title}</div>
                                                        <small className="text-muted">Quantity: {item.quantity}</small>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-4 pt-3 border-top d-flex justify-content-between">
                                        <span className="badge bg-success px-3 py-2 rounded-pill"><i className="bi bi-check2-circle me-1"></i> {order.status}</span>
                                        <button className="btn btn-link text-success text-decoration-none fw-bold p-0" onClick={() => navigate('/all')}>Order Again</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-5 bg-white shadow-sm rounded-4 mt-4">
                    <i className="bi bi-receipt text-muted" style={{ fontSize: '5rem', opacity: '0.3' }}></i>
                    <h3 className="fw-bold text-dark mt-3">No orders found!</h3>
                    <p className="text-muted">You haven't placed any orders yet. Start filling your basket!</p>
                    <button className="btn btn-success btn-lg px-5 rounded-pill mt-3 shadow-sm" onClick={() => navigate('/all')}>
                        Explore Products
                    </button>
                </div>
            )}
        </div>
    )
}

export default OrderHistory;
