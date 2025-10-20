import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Select, Button } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SketchPicker } from 'react-color';

const { Option } = Select;

const UpdateProduct = () => {
    const navigate = useNavigate();
    const params = useParams();

    const [categories, setCategories] = useState([]);
    const [images, setImages] = useState([]); // For new images
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [discountPrice, setDiscountPrice] = useState('');
    const [sizes, setSizes] = useState({});
    const [in_stock, setIn_stock] = useState(true);
    const [category, setCategory] = useState('');
    const [prevImages, setPrevImages] = useState([]); // For displaying previously uploaded images
    const [id, setId] = useState('');
    const [colors, setColors] = useState([]);
    const [fabrics, setFabrics] = useState('');
    const [loading, setLoading] = useState(false);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [selectedColor, setSelectedColor] = useState('#fff');

    const getSingleProduct = async () => {
        try {
            const { data } = await axios.get(`https://backend-seprate.onrender.com/api/product/single-product/${params.slug}`);
            if (data?.success) {
                setName(data?.product.name);
                setDescription(data?.product.description);
                setPrice(data?.product.price);
                setDiscountPrice(data?.product.discountPrice);
                setSizes(data?.product.sizes); // Set sizes      
                setIn_stock(data?.product.in_stock);
                setCategory(data?.product.category._id);
                setId(data?.product._id);
                setPrevImages(data?.product.images);
                setColors(data?.product.colors || []); // Assuming colors are returned from the API
                setFabrics(data?.product.fabrics.join(', ') || ''); // Assuming fabrics are returned as an array
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getSingleProduct();
    }, [params.slug]);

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

    const handleImageChange = (e) => {
        setImages(e.target.files); // Store the selected images
    };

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
            formData.append('in_stock', in_stock);
            formData.append('colors', JSON.stringify(colors));
            formData.append('sizes', JSON.stringify(sizes)); // Send sizes
            formData.append('fabrics', fabrics.split(',').map(item => item.trim()));

            // Append images only if new images are selected
            if (images.length > 0) {
                for (let i = 0; i < images.length; i++) {
                    formData.append('images', images[i]); // Append all selected images
                }
            }

            const { data } = await axios.put(`https://backend-seprate.onrender.com/api/product/update-product/${id}`, formData);

            if (data?.success) {
                toast.success('Product Updated Successfully');
                navigate("/product-control");
            } else {
                toast.error('Failed to update product');
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message || 'Error In Updating Product');
        } finally {
            setLoading(false);
        }
    };
    // Toggle size availability
    const toggleSize = (size) => {
        setSizes((prevSizes) => ({
            ...prevSizes,
            [size]: !prevSizes[size], // Toggle the boolean value for the size
        }));
    };
    return (
        <div className="container mx-auto mt-16 p-4">
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4" onClick={() => navigate(-1)}>
                Go Back
            </button>
            <ToastContainer />
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="lg:w-1/4">
                    <h2 className="text-xl font-semibold mb-4">Admin Menu</h2>
                    {/* Add AdminMenu items here or remove */}
                </div>
                <div className="lg:w-3/4">
                    <h2 className="text-2xl font-bold mb-6 text-center">Update Product</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Select
                            placeholder="Select a Category"
                            size="large"
                            showSearch
                            className="w-full p-0 border rounded-lg"
                            onChange={(value) => setCategory(value)}
                            value={category}
                        >
                            {categories?.map((item) => (
                                <Option value={item._id} key={item._id}>{item.name}</Option>
                            ))}
                        </Select>

                        {/* Image Preview & File Input for New Images */}
                        <div className="mb-3">
                            {prevImages.length > 0 && (
                                <div className="text-center">
                                    {prevImages.map((image, index) => (
                                        <img
                                            key={index}
                                            src={image}
                                            alt={`product image ${index + 1}`}
                                            className="h-36 object-cover mx-auto mb-2"
                                        />
                                    ))}
                                </div>
                            )}

                            {/* File input for new images */}
                            <div className="mt-4">
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="block w-full text-sm text-gray-500
                                    file:mr-4 file:py-2 file:px-4
                                    file:rounded-full file:border-0
                                    file:text-sm file:font-semibold
                                    file:bg-blue-50 file:text-blue-700
                                    hover:file:bg-blue-100"
                                />
                            </div>
                        </div>

                        <input
                            type="text"
                            placeholder="Enter Product Name"
                            className="w-full p-2 border rounded-lg"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Enter Product Description"
                            className="w-full p-2 border rounded-lg"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="Enter Product Price"
                            className="w-full p-2 border rounded-lg"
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
                            placeholder="Select Stock Status"
                            size="large"
                            showSearch
                            className="w-full border rounded-lg"
                            onChange={(value) => setIn_stock(value)}
                            value={in_stock ? true : false}
                        >
                            <Option value={true}>Yes Available</Option>
                            <Option value={false}>Not Available</Option>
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
                                            // Show the selected colors in the UI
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
                        {/* Sizes Section */}
                        <div className="mb-4">
                            <h3 className="text-lg font-semibold">Sizes</h3>
                            <div className="flex gap-4">
                                {Object.keys(sizes).map((size) => (
                                    <Button
                                        key={size}
                                        onClick={() => toggleSize(size)}
                                        className={`${sizes[size] ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'
                                            } p-2 rounded`}
                                    >
                                        {size}
                                    </Button>
                                ))}
                            </div>
                        </div>
                        {/* Fabrics Input */}
                        <input
                            type='text'
                            placeholder='Enter Product Fabrics (comma-separated)'
                            className='w-full p-2 border border-gray-300 rounded-lg'
                            value={fabrics}
                            onChange={(e) => setFabrics(e.target.value)}
                        />

                        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full">
                            Update Product
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateProduct;
