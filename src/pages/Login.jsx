// src/components/Login.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../store/Auth';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [auth, setAuth] = useAuth(); // Use Auth context

    // Redirect if user is already logged in
    useEffect(() => {
        if (auth.token) {
            navigate('/dashboard'); // Redirect to dashboard if already logged in
        }
    }, [auth, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Clear any previous error message

        try {
            const response = await axios.post('https://backend-seprate.onrender.com/api/user/login', { email, password });
            const { token, user } = response.data;

            // Store the token and user in context
            setAuth({ user, token });

            // Store the auth data in localStorage
            localStorage.setItem('auth', JSON.stringify({ token, user }));

            // Set default axios Authorization header after login
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            // Redirect to the dashboard after successful login
            navigate('/dashboard');
        } catch (err) {
            console.error('Login Error:', err);
            setError('Invalid email or password'); // Display error
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-semibold mb-4">Login</h2>
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-blue-500 text-white w-full px-4 py-2 align-middle rounded hover:bg-blue-600 mb-4 mr-4"
                    >
                        Login
                    </button>
                    <button
                        className='bg-blue-500 text-white px-4 w-full py-2 align-middle rounded hover:bg-blue-600 mb-4 mr-4'
                        onClick={() => {
                            navigate('/forgot-password');
                        }}
                    >
                        forgot password
                    </button>
                </form>
                <p className="mt-4">Don't have an account? <Link to={'/signup'} className="text-blue-500">Sign Up</Link></p>
            </div>
        </div>
    );
}
