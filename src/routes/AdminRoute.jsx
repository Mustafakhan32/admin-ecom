// src/routes/AdminRoute.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from "../store/Auth";
import { Outlet } from 'react-router-dom';
import Spinner from '../components/Spinner';
import axios from 'axios';

export default function AdminRoute() {
    const [ok, setOk] = useState(false);
    const [auth] = useAuth();

    useEffect(() => {
        const authCheck = async () => {
            try {
                const res = await axios.get('https://backend-seprate.onrender.com/api/user/admin-auth', {
                    headers: {
                        Authorization: `Bearer ${auth.token}` // Correct token format with 'Bearer' prefix
                    }
                });
                setOk(res.data.ok);
            } catch (error) {
                setOk(false);
            }
        };

        if (auth.token) {
            authCheck();
        } else {
            setOk(false);
        }
    }, [auth.token]);

    if (!ok) {
        return <Spinner path="/" />; // Redirect to login if not authenticated
    }

    return <Outlet />;
}
