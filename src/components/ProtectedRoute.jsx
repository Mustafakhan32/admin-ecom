// src/components/ProtectedRoute.jsx
import React from 'react';
import { Route, Navigate } from 'react-router-dom';

const ProtectedRoute = ({ element, ...rest }) => {
    const token = localStorage.getItem('token'); // Get the token from localStorage

    // Decode token to check role (you can use jwt-decode library)
    const isAdmin = token && JSON.parse(atob(token.split('.')[1])).role === 1;

    return (
        <Route
            {...rest}
            element={isAdmin ? element : <Navigate to="/" />} // Redirect if not admin
        />
    );
};

export default ProtectedRoute;
