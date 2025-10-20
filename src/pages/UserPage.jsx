import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../store/Auth'; // Use the custom hook for auth
import { useNavigate } from 'react-router-dom';

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [admins, setAdmins] = useState([]);
    const [auth] = useAuth(); // Use the custom hook to access auth
    const navigate = useNavigate();

    // Fetch all regular users
    const fetchUsers = async () => {
        try {
            const response = await axios.get('https://backend-seprate.onrender.com/api/user/get-user');
            if (response.data.success) {
                setUsers(response.data.users);
            } else {
                toast.error('Failed to fetch users');
            }
        } catch (error) {
            toast.error('Error fetching users');
            console.error(error);
        }
    };

    // Fetch active admins (excluding the logged-in admin)
    const fetchAdmins = async () => {
        try {
            const loggedInUserId = auth?.user?._id;
            const response = await axios.get(`https://backend-seprate.onrender.com/api/user/get-active-admins/${loggedInUserId}`);
            if (response.data.success) {
                setAdmins(response.data.users);
            } else {
                toast.error('Failed to fetch admins');
            }
        } catch (error) {
            toast.error('Error fetching admins');
            console.error(error);
        }
    };

    // Disable or Enable admin user
    const toggleAdminStatus = async (userId) => {
        try {
            const response = await axios.put(`https://backend-seprate.onrender.com/api/user/toggle-admin/${userId}`);
            if (response.data.success) {
                toast.success('Admin status updated');
                fetchAdmins(); // Refresh the list
            } else {
                toast.error('Failed to update admin status');
            }
        } catch (error) {
            toast.error('Error toggling admin status');
            console.error(error);
        }
    };

    // Delete a user
    const deleteUser = async (userId) => {
        try {
            const response = await axios.delete(`https://backend-seprate.onrender.com/api/user/delete-user/${userId}`);
            if (response.data.success) {
                toast.success('User deleted');
                fetchUsers(); // Refresh the list
            } else {
                toast.error('Failed to delete user');
            }
        } catch (error) {
            toast.error('Error deleting user');
        }
    };

    // Fetch users and admins on component mount
    useEffect(() => {
        fetchUsers();
        fetchAdmins();
    }, []);

    return (
        <div className="p-6 h-screen">
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={() => navigate(-1)}
            >
                Go Back
            </button>
            <h2 className="text-2xl font-semibold mb-4 text-center">All Users Controller</h2>

            <div className="mb-6">
                <h3 className="text-xl text-center font-medium">Total Users: {users.length}</h3>
                <h3 className="text-xl text-center font-medium">Total Admins: {admins.length}</h3>
            </div>

            {/* Users Table */}
            <h3 className="text-xl text-center font-semibold mb-2">Consumer Users Details</h3>
            <div className="overflow-x-auto shadow-lg"> {/* Horizontal scroll */}
                <table className="min-w-full bg-white border border-gray-300">
                    <thead>
                        <tr className="bg-gray-200 text-gray-700 text-center">
                            <th className="py-2 px-4 border-b w-1/5">Name</th>
                            <th className="py-2 px-4 border-b w-1/5">Email</th>
                            <th className="py-2 px-4 border-b w-1/5">Contact</th>
                            <th className="py-2 px-4 border-b w-1/5">Address</th>
                            <th className="py-2 px-4 border-b w-1/5">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user._id} className="hover:bg-gray-100 text-center">
                                <td className="py-2 px-4 border-b">{user.name}</td>
                                <td className="py-2 px-4 border-b">{user.email}</td>
                                <td className="py-2 px-4 border-b">{user.phone}</td>
                                <td className="py-2 px-4 border-b">{user.address}</td>
                                <td className="py-2 px-4 border-b">
                                    <button onClick={() => deleteUser(user._id)} className="text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 focus:outline-none dark:focus:ring-red-800">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Admins Table */}
            <h3 className="text-center text-xl font-semibold mb-2 mt-6">Admin Users Details</h3>
            <div className="overflow-x-auto shadow-lg"> {/* Horizontal scroll */}
                <table className="min-w-full bg-white border border-gray-300">
                    <thead>
                        <tr className="bg-gray-200 text-gray-700 text-center">
                            <th className="py-2 px-4 border-b w-1/5">Name</th>
                            <th className="py-2 px-4 border-b w-1/5">Email</th>
                            <th className="py-2 px-4 border-b w-1/5">Contact</th>
                            <th className="py-2 px-4 border-b w-1/5">Address</th>
                            <th className="py-2 px-4 border-b w-1/5">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {admins.map(admin => (
                            <tr key={admin._id} className="hover:bg-gray-100 text-center">
                                <td className="py-2 px-4 border-b">{admin.name}</td>
                                <td className="py-2 px-4 border-b">{admin.email}</td>
                                <td className="py-2 px-4 border-b">{admin.phone}</td>
                                <td className="py-2 px-4 border-b">{admin.address}</td>
                                <td className="py-2 px-4 border-b">
                                    <button onClick={() => toggleAdminStatus(admin._id)} className={`text-white ${admin.active ? 'bg-red-700' : 'bg-green-700'} hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none`}>
                                        {admin.active ? 'Disable' : 'Enable'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
