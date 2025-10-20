import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post("https://backend-seprate.onrender.com/api/user/forgot-password", {
                email
            });
            if (response && response.data) {
                toast.success('Email Sent');
                navigate("/reset-password");
            }
        } catch (error) {
            console.log("Error from forgot password API", error);
            toast.error('Error Sending Email');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <ToastContainer />
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={() => navigate(-1)}
            >
                Go Back
            </button>
            <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-sm'>
                <h3 className='text-center text-2xl mb-4'>Forgot Password</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <input
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='Enter Your Email'
                            type="email"
                            className="w-full p-2 border border-gray-300 rounded-md"
                        />
                    </div>
                    <div className='text-center'>
                        <button type="submit" className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600" disabled={loading}>
                            {loading ? 'Loading...' : 'Reset Password'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
