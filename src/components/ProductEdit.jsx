import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProductAdmin = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();
    const limit = 100; // Set the number of products per page
    const [page, setPage] = useState(1); // Track current page
    const MAX_DESCRIPTION_LENGTH = 20; // Define your desired character limit

    // Get all products
    const getAllProducts = async () => {
        try {
            const { data } = await axios.get(`https://backend-seprate.onrender.com/api/product/get-product?page=${page}&limit=${limit}`);

            setProducts(data?.products);
        } catch (error) {
            console.log(error);
        }
    };

    // Lifecycle method
    useEffect(() => {
        getAllProducts();
    }, []);

    const handleDelete = async (productId) => {
        try {
            const { data } = await axios.delete(`https://backend-seprate.onrender.com/api/product/delete-product/${productId}`);
            getAllProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    const toggleFeatured = async (productId) => {
        try {
            await axios.put(`https://backend-seprate.onrender.com/api/product/toggle-featured/${productId}`);
            getAllProducts();
        } catch (error) {
            toast.error(error.response?.data?.message);
        }
    };

    return (
        <div className="container mx-auto h-screen mt-2 p-4">
            <ToastContainer />
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={() => navigate(-1)}
            >
                Go Back
            </button>
            <button
                className="bg-blue-500 ml-4 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={() => navigate('/product-control/create-product')}
            >
                Create New Product
            </button>
            <button
                className="bg-blue-500 ml-4 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={() => navigate('/product-control/create-category')}
            >
                Create Category
            </button>
            <h2 className="text-center text-2xl font-bold mb-6">Admin All Products</h2>
            <div className="flex flex-wrap justify-center gap-4">
                {products?.map((product) => (
                    <div key={product._id} className="bg-white shadow-md rounded-lg p-4 w-full max-w-xs">
                        <img
                            className="w-full h-40 object-cover rounded"
                            src={product?.images[0]}
                            alt={product.name}
                        />
                        <div className="mt-2">
                            <h5 className="font-semibold text-lg mb-1">Name: {product.name}</h5>
                            <p className="text-gray-600 mb-1">
                                <b>Description:</b> {product?.description?.length > MAX_DESCRIPTION_LENGTH
                                    ? `${product.description.substring(0, MAX_DESCRIPTION_LENGTH)}...`
                                    : product.description}
                            </p>
                            <p className="text-gray-600 mb-1"><b>Actual-Price:</b> {product?.price}</p>
                            <p className="text-gray-600 mb-1"><b>Discounted-Price:</b> {product?.discountPrice}</p>
                            <p className="text-gray-600 mb-1"><b>Category:</b> {product?.category?.name}</p>
                            <p className="text-gray-600 mb-1"><b>Featured:</b> {product.isFeatured ? 'Yes' : 'No'}</p>
                            <p className="text-gray-600 mb-1"><b>In Stock:</b> {product.in_stock ? 'Yes' : 'No'}</p>
                            <p className="text-gray-600 mb-1"><b>Colors:</b>{product?.colors?.map((color, index) => (<span key={index} className="h-6 w-6 ml-4 inline-block rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2" style={{ backgroundColor: color }}></span>))}</p>
                            <p className="text-gray-600 mb-1"><b>Created At:</b> {new Date(product.createdAt).toLocaleString()}</p>
                        </div>
                        <div className="flex justify-evenly mt-4">
                            <Link to={`/product-control/update/${product.slug}`}>
                                <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                                    Edit
                                </button>
                            </Link>
                            <button
                                onClick={() => handleDelete(product._id)}
                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                            >
                                Delete
                            </button>
                            <button
                                onClick={() => toggleFeatured(product._id)}
                                className={`px-2 py-1 rounded ${product.isFeatured ? 'bg-gray-400 hover:bg-gray-500' : 'bg-green-500 hover:bg-green-600'} text-white`}
                            >
                                {product.isFeatured ? 'Unfeature' : 'Feature'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductAdmin;
