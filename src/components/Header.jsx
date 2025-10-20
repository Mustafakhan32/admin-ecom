import { useAuth } from "../store/Auth";
import { useNavigate } from "react-router-dom";

const Header = () => {
    const [auth, setAuth] = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        setAuth({
            ...auth,
            user: null,
            token: ''
        });
        localStorage.removeItem('auth');
        navigate('/'); // Redirect to the login page
    };

    const handleLogin = () => {
        navigate('/'); // Redirect to the login page
    };

    const handleSignup = () => {
        navigate('/signup'); // Redirect to the signup page
    };

    return (
        <header className="bg-white shadow">
            <div className="flex justify-between items-center p-4">
                <h1 className="text-xl font-semibold">Ecommerce Website Dashboard</h1>
                <div>
                    {auth?.token ? (
                        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mb-4 mr-4">Logout</button>
                    ) : (
                        <>
                            <button onClick={handleLogin} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4 mr-4">Login</button>
                            <button onClick={handleSignup} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4">Sign Up</button>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
