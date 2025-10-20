// src/components/Signup.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../store/Auth';

export default function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [auth] = useAuth(); // Get auth state

    // Redirect if user is already logged in
    useEffect(() => {
        if (auth.token) {
            navigate('/dashboard'); // Redirect to dashboard
        }
    }, [auth, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newUser = { name, email, phone, address: 'hardcoded address for admin', role: 1, password };

        try {
            const response = await axios.post('https://backend-seprate.onrender.com/api/user/signup', newUser);
            if (response.data.success) {
                toast.success('Signup successful! Redirecting to login...');
                navigate('/'); // Navigate to login after signup
            } else {
                toast.error(response.data.message || 'Server Error. Please try again.');
            }
        } catch (error) {
            toast.error('An error occurred. Please try again later.');
            console.error("Error during signup:", error);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-semibold mb-4">Sign Up</h2>
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <form onSubmit={handleSubmit}>
                    {/* Form Fields */}
                    <div className="mb-4">
                        <label className="block text-gray-700">Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Phone</label>
                        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" required />
                    </div>
                    <button type="submit" className="bg-green-500 text-white px-4 w-full py-2 align-middle rounded hover:bg-green-600 mb-4 mr-4">Sign Up</button>
                </form>
                <p className="mt-4">Already have an account? <Link to={"/"} className="text-blue-500">Login</Link></p>
            </div>
        </div>
    );
}
