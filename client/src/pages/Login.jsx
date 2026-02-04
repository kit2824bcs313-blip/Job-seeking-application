import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(formData.email, formData.password);
            navigate('/dashboard');
        } catch (err) {
            console.error("Login Check Error:", err);
            const errorMsg = err.response?.data?.msg || err.message || 'Login failed. Please check your network or server.';
            alert(errorMsg);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Image/Brand */}
            <div className="hidden lg:flex w-1/2 bg-brand-900 relative justify-center items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-600 to-brand-900 opacity-90"></div>
                <div className="relative z-10 p-12 text-white">
                    <h1 className="text-5xl font-bold mb-6">Welcome Back!</h1>
                    <p className="text-xl text-brand-100 max-w-md">Access your dashboard to manage jobs, view applications, and connect with top talent.</p>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
                <div className="absolute bottom-10 right-10 w-60 h-60 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-bounce-slow"></div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex justify-center items-center p-8 bg-white">
                <div className="w-full max-w-md">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">Sign In</h2>
                        <p className="text-gray-500 mt-2">Enter your credentials to continue.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                placeholder="name@company.com"
                                required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-gray-700">Password</label>
                                <a href="#" className="text-sm font-medium text-brand-600 hover:text-brand-500">Forgot password?</a>
                            </div>
                            <input
                                type="password"
                                placeholder="••••••••"
                                required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                        <button className="w-full bg-brand-600 text-white py-3.5 rounded-xl font-bold hover:bg-brand-700 shadow-lg shadow-brand-500/30 transition-all transform hover:-translate-y-0.5">
                            Sign In
                        </button>
                    </form>

                    <p className="mt-8 text-center text-gray-500">
                        Don't have an account? <Link to="/register" className="font-bold text-brand-600 hover:text-brand-500">Create free account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
