import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${scrolled ? 'pt-4' : 'pt-6'}`}>
            <nav className={`
                ${scrolled ? 'w-[90%] md:w-[80%] bg-white/90 shadow-glass border-gray-200/50' : 'w-full max-w-7xl bg-transparent border-transparent'} 
                backdrop-blur-xl border rounded-full transition-all duration-500 px-6 py-3 flex justify-between items-center
            `}>
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-brand-600 text-white p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-700 to-brand-500">JobConnect</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link to="/jobs" className="text-gray-600 hover:text-brand-600 font-medium transition-colors text-sm">Find Jobs</Link>
                    <Link to="/companies" className="text-gray-600 hover:text-brand-600 font-medium transition-colors text-sm">Companies</Link>
                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link to="/profile" className="flex items-center gap-2 group/profile">
                                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-xs font-bold text-brand-600 group-hover/profile:bg-brand-600 group-hover/profile:text-white transition-all">
                                    {user.name.charAt(0)}
                                </div>
                                <span className="text-sm text-gray-500 hidden lg:block group-hover/profile:text-brand-600 transition-colors">
                                    Welcome, <span className="font-semibold text-gray-900">{user.name}</span>
                                </span>
                            </Link>
                            <Link to="/dashboard" className="px-4 py-2 text-sm font-medium text-brand-700 bg-brand-50 hover:bg-brand-100 rounded-full transition-colors">
                                Dashboard
                            </Link>
                            <button onClick={logout} className="text-gray-400 hover:text-red-500 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="text-sm font-semibold text-gray-600 hover:text-brand-600 px-4 py-2 transition-colors">Login</Link>
                            <Link to="/register" className="text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 px-5 py-2.5 rounded-full shadow-glow hover:shadow-lg transform hover:-translate-y-0.5 transition-all">
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
