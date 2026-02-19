import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState(''); // Kept for UI but not used for auth
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email);
        navigate('/');
    };

    return (
        <div className="w-full h-screen bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08648f/US-en-20221107-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center">
            <div className="bg-black/60 fixed top-0 left-0 w-full h-screen"></div>
            <div className="fixed w-full px-4 py-24 z-50">
                <div className="max-w-[450px] h-[600px] mx-auto bg-black/75 text-white rounded-md">
                    <div className="max-w-[320px] mx-auto py-16">
                        <h1 className="text-3xl font-bold">Sign In</h1>
                        <form onSubmit={handleSubmit} className="w-full flex flex-col py-4">
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                className="p-3 my-2 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-gray-500"
                                type="email"
                                placeholder="Email"
                                autoComplete="email"
                                required
                            />
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                className="p-3 my-2 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-gray-500"
                                type="password"
                                placeholder="Password"
                                autoComplete="current-password"
                                required
                            />
                            <button className="bg-red-600 py-3 my-6 rounded font-bold hover:bg-red-700 transition duration-300">
                                Sign In
                            </button>
                            <div className="flex justify-between items-center text-sm text-gray-400">
                                <p><input className="mr-2 accent-gray-500" type="checkbox" />Remember me</p>
                                <p className="hover:underline cursor-pointer">Need Help?</p>
                            </div>
                            <p className="py-8">
                                <span className="text-gray-400">New to Netflix?</span>{' '}
                                <Link to="/signup" className="text-white hover:underline font-medium">
                                    Sign Up now
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Login;
