import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Modal } from "antd";
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreateCategory = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState('');
    const [visible, setVisible] = useState(false);
    const [selected, setSelected] = useState(null);
    const [updatedName, setUpdatedName] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('https://backend-seprate.onrender.com/api/category/create-category', { name });
            if (data?.success) {
                setName(''); // Clear the input field
                getAllCategories();
                toast.success(data.message || 'Category Created Successfully');
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message || 'Error In Creating Category');
        }
    };

    const getAllCategories = async () => {
        try {
            const { data } = await axios.get('https://backend-seprate.onrender.com/api/category/get-category');
            if (data?.success) {
                setCategories(data?.category);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message || 'Error In Fetching Categories');
        }
    };

    useEffect(() => {
        getAllCategories();
    }, []);

    const handleUpdateSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.put(`https://backend-seprate.onrender.com/api/category/update-category/${selected._id}`, { name: updatedName });
            if (data.success) {
                setSelected(null);
                setUpdatedName('');
                setVisible(false);
                getAllCategories();
                toast.success(data.message || 'Category Updated Successfully');
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message || 'Error In Updating Category');
        }
    };

    const handleDeleteSubmit = async (id) => {
        try {
            const { data } = await axios.delete(`https://backend-seprate.onrender.com/api/category/delete-category/${id}`);
            if (data.success) {
                getAllCategories();
                toast.success(data.message || 'Category Deleted Successfully');
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message || 'Error In Deleting Category');
        }
    };

    return (
        <div className="container mx-auto p-4">
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={() => navigate(-1)}
            >
                Go Back
            </button>
            <ToastContainer />
            <h2 className="text-center text-2xl font-bold mb-6">Create Category</h2>
            <form onSubmit={handleSubmit} className="mb-6">
                <input
                    type='text'
                    placeholder='Enter Category Name'
                    className='w-full p-2 border border-gray-300 rounded-lg mb-4'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <button
                    type='submit'
                    className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
                >
                    Create Category
                </button>
            </form>
            <div className='overflow-x-auto'>
                <table className='min-w-full divide-y divide-gray-200'>
                    <thead className='bg-gray-50'>
                        <tr>
                            <th scope="col" className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Name</th>
                            <th scope="col" className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Action</th>
                        </tr>
                    </thead>
                    <tbody className='bg-white divide-y divide-gray-200'>
                        {categories.map((item) => (
                            <tr key={item._id}>
                                <td className='px-6 py-4 whitespace-nowrap'>{item.name}</td>
                                <td className='px-6 py-4 whitespace-nowrap flex space-x-2'>
                                    <button
                                        className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
                                        onClick={() => {
                                            setVisible(true);
                                            setUpdatedName(item.name);
                                            setSelected(item);
                                        }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'
                                        onClick={() => handleDeleteSubmit(item._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Modal
                title="Edit Category"
                onCancel={() => setVisible(false)}
                footer={null}
                open={visible}
            >
                <form onSubmit={handleUpdateSubmit}>
                    <input
                        type='text'
                        placeholder='Update Category Name'
                        className='w-full p-2 border border-gray-300 rounded-lg mb-4'
                        value={updatedName}
                        onChange={(e) => setUpdatedName(e.target.value)}
                        required
                    />
                    <button
                        type='submit'
                        className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
                    >
                        Update Category
                    </button>
                </form>
            </Modal>
        </div>
    );
};

export default CreateCategory;
