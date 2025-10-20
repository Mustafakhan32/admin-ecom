import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Spinner = ({ path = '/' }) => {
    const [count, setCount] = useState(2);
    const navigate = useNavigate();

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prevValue) => --prevValue);
        }, 750); // Decrease countdown by 1 second

        if (count === 0) {
            navigate(path);
        }

        return () => {
            clearInterval(interval);
        };
    }, [count, navigate, path]);

    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <h1 className="text-3xl mb-4">Redirecting in {count} seconds...</h1>
            <div className="border-4 border-t-transparent border-gray-200 rounded-full w-16 h-16 animate-spin"></div>
        </div>
    );
};

export default Spinner;
