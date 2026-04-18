import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { showToast } from './toastSlicer';
import API_URL from '../api';

function UserLogin() {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate()
    const location = useLocation()
    const dispatch = useDispatch();
    const [user, setUser] = useState({ username: "", email: "", password: "" });

    function handleChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await axios.get(`${API_URL}/users`);
            const users = res.data;

            if (isLogin) {
                const foundUser = users.find(u => u.email === user.email && u.password === user.password);
                if (foundUser) {
                    localStorage.setItem("user", JSON.stringify(foundUser));
                    dispatch(showToast({ message: `Welcome back, ${foundUser.username}!` }))
                    
                    // Redirect back to intended page (e.g. Cart) or Home
                    const from = location.state?.from || '/';
                    navigate(from);
                } else {
                    dispatch(showToast({ message: "Invalid Credentials or User Not Found!", type: "error" }))
                }
            } else {
                const exists = users.find(u => u.email === user.email);
                if (exists) {
                    dispatch(showToast({ message: "User already exists! Please Login.", type: "error" }))
                    setIsLogin(true);
                } else {
                    await axios.post(`${API_URL}/users`, user);
                    dispatch(showToast({ message: "Signup Successful! Please Login." }))
                    setIsLogin(true);
                }
            }
        } catch (error) {
            dispatch(showToast({ message: "Error Connecting to server!", type: "error" }))
        }
    }

    return (
        <div className='auth-page-wrapper'>
            <div className="auth-card shadow-lg">
                <div className="auth-card-header">
                    <i className={isLogin ? "bi bi-person-circle" : "bi bi-person-plus-fill"}></i>
                    <h3 className="fw-bold mb-0">{isLogin ? "Welcome Back" : "Create Account"}</h3>
                    <small className="opacity-75">{isLogin ? "Login to access your basket" : "Join BigBasket today"}</small>
                </div>
                <div className="auth-card-body">
                    <form onSubmit={handleSubmit}>
                        {!isLogin && (
                            <div className="auth-input-group">
                                <i className="bi bi-person-vcard-fill"></i>
                                <input type="text" name="username" placeholder='Full Name' className="form-control auth-input" onChange={handleChange} required />
                            </div>
                        )}

                        <div className="auth-input-group">
                            <i className="bi bi-envelope-at-fill"></i>
                            <input type="email" name='email' placeholder='Email Address' className="form-control auth-input" onChange={handleChange} required />
                        </div>

                        <div className="auth-input-group">
                            <i className="bi bi-key-fill"></i>
                            <input type="password" name='password' placeholder='Password' className="form-control auth-input" onChange={handleChange} required />
                        </div>

                        <button type='submit' className='btn btn-success w-100 auth-btn shadow-sm'>
                            {isLogin ? "Sign In" : "Register Now"}
                        </button>

                        <div className="text-center mt-4">
                            <button type="button" className='btn btn-link text-success text-decoration-none fw-bold' onClick={() => setIsLogin(!isLogin)}>
                                {isLogin ? "New to BigBasket? Create account" : "Already have an account? Sign In"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UserLogin
