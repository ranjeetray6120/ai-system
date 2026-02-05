import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../api/auth';
import { User, Lock, Mail, Key } from 'lucide-react';

export default function Auth({ isRegister = false }) {
    const [formData, setFormData] = useState({ username: '', password: '', email: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [isLoginView, setIsLoginView] = useState(!isRegister);

    const toggleView = () => {
        setIsLoginView(!isLoginView);
        setError('');
        setFormData({ username: '', password: '', email: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLoginView) {
                const data = await login(formData.username, formData.password);
                localStorage.setItem('token', data.token);
                localStorage.setItem('username', data.username);
                // data.apiKey is also available
                if (data.apiKey) {
                    localStorage.setItem('apiKey', data.apiKey);
                }
                navigate('/dashboard');
            } else {
                await register(formData.username, formData.email, formData.password);
                // Auto switch to login or auto-login
                alert('Registration Successful! Please Login.');
                setIsLoginView(true);
            }
        } catch (err) {
            setError(err.response?.data || 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
            <div className="w-full max-w-md rounded-lg bg-gray-800 p-8 shadow-lg">
                <h2 className="mb-6 text-center text-3xl font-bold text-blue-400">
                    {isLoginView ? 'Welcome Back' : 'Create Account'}
                </h2>

                {error && (
                    <div className="mb-4 rounded bg-red-500/20 p-3 text-red-200 text-sm">
                        {typeof error === 'string' ? error : JSON.stringify(error)}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Username"
                            className="w-full rounded bg-gray-700 p-3 pl-10 text-white outline-none focus:ring-2 focus:ring-blue-500"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            required
                        />
                    </div>

                    {!isLoginView && (
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full rounded bg-gray-700 p-3 pl-10 text-white outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    )}

                    <div className="relative">
                        <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full rounded bg-gray-700 p-3 pl-10 text-white outline-none focus:ring-2 focus:ring-blue-500"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded bg-blue-600 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
                    >
                        {loading ? 'Processing...' : isLoginView ? 'Login' : 'Register'}
                    </button>
                </form>

                <p className="mt-4 text-center text-gray-400">
                    {isLoginView ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={toggleView} className="text-blue-400 hover:underline">
                        {isLoginView ? 'Register' : 'Login'}
                    </button>
                </p>
            </div>
        </div>
    );
}
