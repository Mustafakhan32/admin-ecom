// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-gray-800">
            <div className="text-center">
                <h1 className="text-6xl font-bold">404</h1>
                <h2 className="text-2xl mt-4">Oops! Page not found.</h2>
                <p className="mt-2">The page you are looking for does not exist.</p>
            </div>
                <Link to="/" className="mt-8 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300">
                    Go to Home
                </Link>

        </div>
    );
};

export default NotFound;
