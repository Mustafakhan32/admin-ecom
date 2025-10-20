import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../store/Auth';
import moment from 'moment';
import { Select } from 'antd';
import { useNavigate } from 'react-router-dom';

const OrderControl = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState(["Not Process", "Processing", "Shipped", "Delivered", "Cancelled"]);
    const [orders, setOrders] = useState([]);
    const [auth] = useAuth();

    const getOrders = async () => {
        try {
            const { data } = await axios.get('https://backend-seprate.onrender.com/api/user/all-orders');
            setOrders(data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (orderId) => {
        try {
            await axios.delete(`https://backend-seprate.onrender.com/api/user/delete-order/${orderId}`);
            getOrders(); // Refresh the order list after deletion
        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = async (orderId, value) => {
        try {
            await axios.put(`https://backend-seprate.onrender.com/api/user/order-status/${orderId}`, { status: value });
            getOrders();
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (auth?.token) getOrders();
    }, [auth?.token]);

    return (
        <div className="container h-screen mx-auto p-4">
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={() => navigate(-1)}
            >
                Go Back
            </button>
            <h2 className="text-center text-2xl font-bold mb-6">Admin All Orders</h2>
            {orders?.map((o, i) => (
                <div key={i} className='border shadow my-4 p-3'>
                    <div className="overflow-x-auto">
                        <table className='min-w-full divide-y divide-gray-200'>
                            <thead className='bg-gray-100'>
                                <tr className='text-center'>
                                    <th className='px-4 py-2'>#</th>
                                    <th className='px-4 py-2'>Status</th>
                                    <th className='px-4 py-2'>Buyer</th>
                                    <th className='px-4 py-2'>Email</th>
                                    <th className='px-4 py-2'>Address</th>
                                    <th className='px-4 py-2'>Phone</th>
                                    <th className='px-4 py-2'>Order Date</th>
                                    <th className='px-4 py-2'>Payment Status</th>
                                    <th className='px-4 py-2'>Payment Method</th>
                                    <th className='px-4 py-2'>Total Products</th>
                                    <th className='px-4 py-2'>Grand Total</th>
                                    <th className='px-4 py-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className='text-center'>
                                    <td className='px-4 py-2'>{i + 1}</td>
                                    <td className='px-4 py-2'>
                                        <Select defaultValue={o?.status} bordered={false} onChange={(value) => handleChange(o._id, value)}>
                                            {status.map((s, i) => (
                                                <Select.Option key={i} value={s}>{s}</Select.Option>
                                            ))}
                                        </Select>
                                    </td>
                                    <td className='px-4 py-2'>{o?.purchaser?.name}</td>
                                    <td className='px-4 py-2'>{o?.purchaser?.email}</td>
                                    <td className='px-4 py-2'>{o?.purchaser?.address}</td>
                                    <td className='px-4 py-2'>{o?.purchaser?.phone}</td>
                                    <td className='px-4 py-2'>{moment(o?.createdAt).format('MMMM Do YYYY, h:mm a')}</td>
                                    <td className='px-4 py-2'>{o?.payment?.success ? "Success" : "Failed"}</td>
                                    <td className='px-4 py-2'>{o?.paymentMethod}</td>
                                    <td className='px-4 py-2'>{o?.products?.length}</td>
                                    <td className='px-4 py-2'>{o?.total}</td>
                                    <td className='px-4 py-2'>
                                        <button className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600' onClick={() => handleDelete(o._id)}>
                                            Delete Order
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-4">
                        <h3 className='text-lg font-semibold'>Products</h3>
                        <div className='flex flex-wrap'>
                            {o.products.map((prod, k) => (
                                <div className='w-1/4 p-2' key={k}>
                                    <div className='border rounded-lg overflow-hidden shadow'>
                                        <img
                                            className='w-full h-48 object-cover'
                                            src={prod.images[0]}
                                            alt={prod.name}
                                        />
                                        <div className='p-4'>
                                            <p className='font-bold'>Name: {prod.name}</p>
                                            <p>Quantity: {prod.quantity}</p>
                                            <p>Price: {prod.total || (Number(prod.price) * prod.quantity)}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default OrderControl;
