import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ResetPassword = () => {
    const [email, setEmail] = useState('');
    const [resetCode, setResetCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post("https://backend-seprate.onrender.com/api/user/reset-code-password", {
                email,
                resetCode,
                newPassword
            });
            if (response && response.data) {
                setLoading(false);
                toast.success('Password Reset Successful');
                navigate("/login");
            }
        } catch (error) {
            console.log("Error from resetting password API", error);
            setLoading(false);
            toast.error('Error Resetting Password');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <ToastContainer />
            <button className='mb-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600' onClick={() => navigate(-1)}>Go Back</button>
            <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-sm'>
                <h3 className='text-center text-2xl mb-4'>Reset Password</h3>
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
                    <div className="mb-4">
                        <input
                            required
                            value={resetCode}
                            onChange={(e) => setResetCode(e.target.value)}
                            placeholder='Enter Your Reset Code'
                            type="text"
                            className="w-full p-2 border border-gray-300 rounded-md"
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            required
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder='Enter Your New Password'
                            type="password"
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

export default ResetPassword;
