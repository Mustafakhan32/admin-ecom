import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const DiscountGenerate = () => {
    const [coupons, setCoupons] = useState([]); // Changed 'coupon' to 'coupons' for clarity
    const navigate = useNavigate();

    // Function to fetch coupon data
    const fetchData = async () => {
        try {
            const response = await axios.get('https://backend-seprate.onrender.com/api/coupon/generate-coupon');
            const resp = response.data;
            setCoupons(prevCoupons => [...prevCoupons, resp]);
            getCoupon();
            // Handle generated coupon logic if needed
            console.log(resp); // Log response for debugging
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    // Function to delete all coupons
    const deleteData = async () => {
        try {
            await axios.delete('https://backend-seprate.onrender.com/api/coupon/delete-all-coupons');
            setCoupons([]); // Clear the coupons after deletion
        } catch (error) {
            console.error('Error deleting data:', error);
        }
    };

    // Function to get all coupons
    const getCoupon = async () => {
        try {
            const response = await axios.get('https://backend-seprate.onrender.com/api/coupon/get-coupon');
            setCoupons(response.data); // Set fetched coupons
        } catch (error) {
            console.log('Error fetching coupons:', error);
        }
    };

    // Call the function to initiate the process
    useEffect(() => {
        getCoupon();
    }, []);

    return (
        <div className="p-5 h-screen bg-gray-50">
            <button
                onClick={() => navigate(-1)}
                className="mb-4 p-2 bg-blue-600 text-white rounded transition duration-300 hover:bg-blue-700"
            >
                Go Back
            </button>

            <div className="mb-4 space-x-2">
                <button
                    onClick={fetchData}
                    className="p-2 bg-blue-600 text-white rounded transition duration-300 hover:bg-blue-700"
                >
                    Generate Coupon
                </button>
                <button
                    onClick={deleteData}
                    className="p-2 bg-red-600 text-white rounded transition duration-300 hover:bg-red-700"
                >
                    Delete All Coupons
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {coupons?.map((coupon, id) => (
                    <div key={id} className="border p-4 rounded shadow-md bg-white">
                        <p className="font-semibold"><strong>Code:</strong> {coupon.code}</p>
                        <p className="text-gray-700"><strong>Generated At:</strong> {new Date(coupon.generatedAt).toLocaleString()}</p>
                        <p className="text-gray-700"><strong>Used By:</strong> {coupon.usedBy ? coupon.usedBy.name : "Not used yet"}</p>

                        {coupon.usedBy && (
                            <div className="mt-2 p-2 bg-gray-100 rounded">
                                <p className="text-gray-700"><strong>Email:</strong> {coupon.usedBy.email}</p>
                                <p className="text-gray-700"><strong>Phone:</strong> {coupon.usedBy.phone}</p>
                                <p className="text-gray-700"><strong>Address:</strong> {coupon.usedBy.address}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>

    );
};

export default DiscountGenerate;
