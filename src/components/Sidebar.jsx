// src/components/Sidebar.jsx
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false); // State to track sidebar open/closed

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={`flex ${isOpen ? 'w-70' : 'w-10'} transition-width duration-300 bg-gray-800 text-white `}>
            <div className="flex flex-col justify-between h-auto">
                <div>
                    {/* Toggle button for small screens */}
                    <button
                        title='Menu'
                        onClick={toggleSidebar}
                        className="p-2 mt-2 transition-width duration-300 text-gray-300 hover:bg-gray-700 rounded-full md:hidden"
                    >
                        <svg
                            className="w-6 h-6 "
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </button>
                    <nav className="mt-4">
                        {/* Navigation Links */}
                        <Link to="/dashboard" className={`flex items-center py-2 px-2 transition-colors duration-200 hover:bg-gray-700 rounded-md ${isOpen ? 'block' : 'hidden'}`}>
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 2a1 1 0 00-1 1v1H6a1 1 0 000 2h3v3a1 1 0 002 0V5h3a1 1 0 000-2h-3V3a1 1 0 00-1-1z" />
                            </svg>
                            {isOpen && <span>Dashboard</span>}
                        </Link>
                        <Link to="/users" className={`flex items-center py-2 px-2 transition-colors duration-200 hover:bg-gray-700 rounded-md ${isOpen ? 'block' : 'hidden'}`}>
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 12h-2v-2h2v2zm0-4h-2V7h2v3z" />
                            </svg>
                            {isOpen && <span>Users Control</span>}
                        </Link>
                        <Link to="/product-control" className={`flex items-center py-2 px-2 transition-colors duration-200 hover:bg-gray-700 rounded-md ${isOpen ? 'block' : 'hidden'}`}>
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M16 6a1 1 0 00-.39-.78l-4-2A1 1 0 0011 3v2H5a1 1 0 00-.84.45L1 10a1 1 0 00.06 1.17l4.12 4.12a1 1 0 001.41 0l2.3-2.3a1 1 0 00.24-.73V9a1 1 0 011-1h5a1 1 0 001-1zm-2 0H11v3h3V6z" />
                            </svg>
                            {isOpen && <span>Product Control</span>}
                        </Link>
                        <Link to="/order-control" className={`flex items-center py-2 px-2 transition-colors duration-200 hover:bg-gray-700 rounded-md ${isOpen ? 'block' : 'hidden'}`}>
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M4 6h12a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z" />
                            </svg>
                            {isOpen && <span>Order Control</span>}
                        </Link>
                        <Link to="/dis-coupon" className={`flex items-center py-2 px-2 transition-colors duration-200 hover:bg-gray-700 rounded-md ${isOpen ? 'block' : 'hidden'}`}>
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 2a1 1 0 00-1 1v1H6a1 1 0 000 2h3v3a1 1 0 002 0V5h3a1 1 0 000-2h-3V3a1 1 0 00-1-1z" />
                            </svg>
                            {isOpen && <span>Discount Coupon Generator</span>}
                        </Link>
                        <Link to="/my-info" className={`flex items-center py-2 px-2 transition-colors duration-200 hover:bg-gray-700 rounded-md ${isOpen ? 'block' : 'hidden'}`}>
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 12h-2v-2h2v2zm0-4h-2V7h2v3z" />
                            </svg>
                            {isOpen && <span>My Profile</span>}
                        </Link>
                    </nav>
                </div>
            </div>
            <button
                onClick={toggleSidebar}
                className={`p-2 hidden md:block transition-width duration-300 ${isOpen ? 'hidden' : 'block'} text-gray-300 hover:bg-gray-700`}
            >
                <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
            </button>
        </div>
    );
};

export default Sidebar;
