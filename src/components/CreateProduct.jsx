import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Select, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SketchPicker } from 'react-color';

const { Option } = Select;

const CreateProduct = () => {
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [images, setImages] = useState([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [discountPrice, setDiscountPrice] = useState('');
    const [inStock, setIn_Stock] = useState(false);
    const [category, setCategory] = useState('');
    const [colors, setColors] = useState([]);
    const [sizes, setSizes] = useState({ S: false, M: false, L: false, XL: false }); // Updated sizes state
    const [fabrics, setFabrics] = useState('');
    const [loading, setLoading] = useState(false);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [selectedColor, setSelectedColor] = useState('#fff');

    const getAllCategory = async () => {
        try {
            const { data } = await axios.get('https://backend-seprate.onrender.com/api/category/get-category');
            if (data?.success) {
                setCategories(data?.category);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getAllCategory();
    }, []);

    const handleColorAdd = () => {
        if (selectedColor && !colors.includes(selectedColor)) {
            setColors((prevColors) => [...prevColors, selectedColor]);
            setSelectedColor('#fff'); // Reset selected color
        } else {
            toast.warn('Color already selected or no color selected');
        }
    };

    const handleColorRemove = (color) => {
        setColors((prevColors) => prevColors.filter((c) => c !== color));
    };

    const toggleSize = (size) => {
        setSizes((prevSizes) => {
            const newSizes = {
                ...prevSizes,
                [size]: !prevSizes[size], // Toggle the boolean value for the size
            };
            return newSizes; // Return the new state
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const formData = new FormData();
            formData.append('name', name);
            formData.append('description', description);
            formData.append('price', price);
            formData.append('discountPrice', discountPrice);
            formData.append('category', category);
            formData.append('in_stock', inStock);
            formData.append('colors', JSON.stringify(colors));
            formData.append('sizes', JSON.stringify(sizes)); // Send the sizes object
            formData.append('fabrics', fabrics.split(',').map(item => item.trim()));

            for (const file of images) {
                formData.append('images', file);
            }

            const { data } = await axios.post('https://backend-seprate.onrender.com/api/product/create-product', formData);
            if (data?.success) {
                toast.success(data?.message || 'Product Created Successfully');
                navigate("/product-control");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message || 'Error In Creating Product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto my-10 p-4">
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                onClick={() => navigate(-1)}
            >
                Go Back
            </button>
            <ToastContainer />
            <h2 className="text-center text-2xl font-bold mb-6">Add Products</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Select
                    bordered
                    placeholder="Select a Category"
                    size='large'
                    showSearch
                    className='w-full'
                    onChange={(value) => setCategory(value)}
                >
                    {categories?.map((item) => (
                        <Option value={item._id} key={item._id}>{item.name}</Option>
                    ))}
                </Select>

                <div className='mb-4'>
                    <Button
                        className='w-full'
                        onClick={() => document.getElementById('file-upload').click()}
                    >
                        {images.length > 0 ? `${images.length} files selected` : "Upload Product Images"}
                    </Button>
                    <input
                        id='file-upload'
                        type='file'
                        accept='image/*'
                        hidden
                        onChange={(e) => setImages(e.target.files)}
                        multiple
                    />
                </div>

                {images.length > 0 && (
                    <div className='flex flex-wrap justify-center mb-4'>
                        {Array.from(images).map((file, index) => (
                            <img
                                key={index}
                                src={URL.createObjectURL(file)}
                                alt={`product image ${index + 1}`}
                                className='h-36 object-cover mx-2'
                            />
                        ))}
                    </div>
                )}

                <input
                    type='text'
                    placeholder='Enter Product Name'
                    className='w-full p-2 border border-gray-300 rounded-lg'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type='text'
                    placeholder='Enter Product Description'
                    className='w-full p-2 border border-gray-300 rounded-lg'
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input
                    type='number'
                    placeholder='Enter Product Price'
                    className='w-full p-2 border border-gray-300 rounded-lg'
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <input
                    type='number'
                    placeholder='Enter Discount Price'
                    className='w-full p-2 border border-gray-300 rounded-lg'
                    value={discountPrice}
                    onChange={(e) => setDiscountPrice(e.target.value)}
                />

                <Select
                    bordered
                    placeholder="Select Stock Status"
                    size='large'
                    showSearch
                    className='w-full'
                    onChange={(value) => setIn_Stock(value)}
                >
                    <Option value={false}>Not Available</Option>
                    <Option value={true}>Yes Available</Option>
                </Select>

                {/* Colors Section */}
                <div className='mb-4'>
                    <Button onClick={() => setShowColorPicker(!showColorPicker)} className='w-full'>
                        {showColorPicker ? "Hide Color Picker" : "Choose Colors"}
                    </Button>
                    {showColorPicker && (
                        <div>
                            <SketchPicker
                                color={selectedColor}
                                onChangeComplete={(color) => setSelectedColor(color.hex)} // Update the selected color
                            />
                            <Button
                                onClick={handleColorAdd}
                                className='mt-2'
                            >
                                Confirm Color
                            </Button>
                            <Button
                                onClick={() => setShowColorPicker(false)}
                                className='mt-2 ml-2'
                            >
                                Close
                            </Button>
                            <Button
                                onClick={() => {
                                    setShowColorPicker(false); // Close the color picker
                                    toast.success(`Selected Colors: ${colors.join(', ')}`);
                                }}
                                className='mt-2 ml-2'
                            >
                                Done
                            </Button>
                            <div className="flex flex-wrap mt-2">
                                {colors.map((color, index) => (
                                    <div key={index} className="flex items-center mr-2 mb-2">
                                        <div style={{ backgroundColor: color }} className="h-8 w-8 border border-gray-300 rounded-full"></div>
                                        <button
                                            onClick={() => handleColorRemove(color)}
                                            className="ml-2 text-red-500"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sizes Input */}
                <div className="mb-4">
                    <h3 className="font-bold">Select Sizes:</h3>
                    {Object.keys(sizes).map((size) => (
                        <Button
                            key={size}
                            type={sizes[size] ? 'primary' : 'default'}
                            onClick={() => toggleSize(size)}
                            className='mr-2'
                        >
                            {size} {sizes[size] ? '✓' : ''}
                        </Button>
                    ))}
                </div>


                <textarea
                    placeholder='Enter Fabrics (comma separated)'
                    className='w-full p-2 border border-gray-300 rounded-lg'
                    value={fabrics}
                    onChange={(e) => setFabrics(e.target.value)}
                />

                <button
                    type='submit'
                    className='w-full bg-green-500 text-white p-2 rounded-lg'
                    disabled={loading}
                >
                    {loading ? 'Creating Product...' : 'Create Product'}
                </button>
            </form >
        </div >
    );
};

export default CreateProduct;
