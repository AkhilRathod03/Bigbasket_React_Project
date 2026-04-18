import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideToast } from './toastSlicer';

function Toast() {
    const { message, type, visible } = useSelector((state) => state.toast);
    const dispatch = useDispatch();

    useEffect(() => {
        if (visible) {
            const timer = setTimeout(() => {
                dispatch(hideToast());
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [visible, dispatch]);

    if (!visible) return null;

    return (
        <div className="toast-container-custom">
            <div className={`custom-toast ${type === 'error' ? 'error' : ''}`}>
                <i className={`bi ${type === 'error' ? 'bi-exclamation-circle-fill text-danger' : 'bi-check-circle-fill text-success'}`}></i>
                <span className="fw-bold">{message}</span>
            </div>
        </div>
    );
}

export default Toast;
