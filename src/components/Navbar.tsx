import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Navbar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="flex items-center justify-between p-4 z-[100] w-full absolute top-0 bg-transparent bg-gradient-to-b from-black/80 to-transparent">
            <Link to="/" className="text-red-600 text-4xl font-bold cursor-pointer tracking-tighter">
                NETFLIX
            </Link>
            <div>
                <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-4 py-1.5 rounded font-semibold cursor-pointer hover:bg-red-700 transition duration-300 flex items-center gap-2 text-sm"
                >
                    <LogOut size={16} /> Sign Out
                </button>
            </div>
        </nav>
    );
};
export default Navbar;
