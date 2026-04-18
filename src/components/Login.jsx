import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { showToast } from './toastSlicer'
import API_URL from '../api'

function Login() {
    const [admin, setAdmin] = useState({ adminname: "", password: "" })
    let navigate = useNavigate();
    const dispatch = useDispatch();

    function handleChange(e) {
        setAdmin({ ...admin, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault();
        
        // Hardcoded Admin Credentials to save MockAPI resource space
        const VALID_ADMIN = {
            adminname: "akhil",
            password: "123456"
        };

        if (admin.adminname === VALID_ADMIN.adminname && admin.password === VALID_ADMIN.password) {
            localStorage.setItem("adminname", admin.adminname);
            dispatch(showToast({ message: "Admin Login Successful!" }));
            navigate("/dashboard");
        } else {
            dispatch(showToast({ message: "Invalid Admin Credentials!", type: "error" }));
        }
    }

    return (
        <div className='auth-page-wrapper'>
            <div className="auth-card shadow-lg">
                <div className="auth-card-header">
                    <i className="bi bi-person-lock text-success"></i>
                    <h3 className="fw-bold mb-0">Admin Portal</h3>
                    <small className="opacity-75">Secure access for management</small>
                </div>
                <div className="auth-card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="auth-input-group">
                            <i className="bi bi-person-fill"></i>
                            <input type='text' placeholder='Admin Name' name="adminname" className='form-control auth-input' onChange={handleChange} value={admin.adminname} required />
                        </div>

                        <div className="auth-input-group">
                            <i className="bi bi-shield-lock-fill"></i>
                            <input type='password' placeholder='Password' name="password" className='form-control auth-input' onChange={handleChange} value={admin.password} required />
                        </div>

                        <button type='submit' className='btn btn-success w-100 auth-btn shadow-sm'>
                            Login to Dashboard
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login
