import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import UsersPage from './pages/UserPage';
import ProgressBar from './components/ProgressBar';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Signup from './pages/Signup';
import Login from './pages/Login';
import MyProfile from './components/MyProfile';
import OrderMain from './pages/OrderMain';
import DisMain from './pages/DisMain';
import ProductMain from './pages/ProductMain';
import AdminRoute from './routes/AdminRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import UpdateProduct from './components/UpdateProduct';
import CreateProduct from './components/CreateProduct';
import CreateCategory from './components/CreateCategory';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import NotFound from './components/NotFound';

function App() {
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setProgress(0);
    const startProgress = setTimeout(() => setProgress(50), 50);
    const finishProgress = setTimeout(() => setProgress(100), 400);

    return () => {
      clearTimeout(startProgress);
      clearTimeout(finishProgress);
    };
  }, [location]);

  return (
    <>
      <ProgressBar progress={progress} />
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Header />
          <ToastContainer position="top-right" autoClose={3000} />

          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/signup" element={<Signup />} />

            {/* Private Routes */}
            <Route element={<AdminRoute />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/my-info" element={<MyProfile />} />
              <Route path="/order-control" element={<OrderMain />} />
              <Route path="/product-control" element={<ProductMain />} />
              <Route path="/product-control/create-category" element={<CreateCategory />} />
              <Route path="/product-control/create-product" element={<CreateProduct />} />
              <Route path="/product-control/update/:slug" element={<UpdateProduct />} />
              <Route path="/dis-coupon" element={<DisMain />} />
            </Route>

            {/* Catch-all route for undefined paths */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
