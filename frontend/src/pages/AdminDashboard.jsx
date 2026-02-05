import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Shield, Users, Key, Activity, Loader } from 'lucide-react';
import { getSystemStats, getAllUsers } from '../api/admin';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ totalUsers: 0, activeKeys: 0, systemStatus: 'Loading...' });
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const statsData = await getSystemStats();
            setStats(statsData);

            const usersData = await getAllUsers();
            setUsers(usersData);
        } catch (err) {
            console.error(err);
            setError("Failed to load Admin Data. Are you an Admin?");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('apiKey');
        navigate('/login');
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
            <Loader className="animate-spin mr-2" /> Loading Admin Portal...
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <nav className="bg-red-900/20 p-4 border-b border-red-900/50 flex justify-between items-center sticky top-0 backdrop-blur-sm z-10">
                <h1 className="text-2xl font-bold text-red-500 flex items-center gap-2">
                    <Shield /> Admin Portal
                </h1>
                <div className="flex items-center gap-4">
                    <span className="text-red-200 text-sm bg-red-900/40 px-2 py-1 rounded border border-red-800">
                        System Status: {stats.systemStatus}
                    </span>
                    <button onClick={handleLogout} className="text-red-400 hover:text-white flex items-center gap-1">
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </nav>

            <div className="container mx-auto p-4 md:p-10">
                {error && (
                    <div className="bg-red-500/20 text-red-200 p-4 rounded mb-6 border border-red-500/50">
                        {error}
                    </div>
                )}

                <h2 className="text-3xl font-bold mb-6 text-gray-100">System Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <StatCard
                        title="Total Users"
                        value={stats.totalUsers}
                        icon={<Users className="text-blue-400" size={24} />}
                        color="border-blue-500"
                    />
                    <StatCard
                        title="Active API Keys"
                        value={stats.activeKeys}
                        icon={<Key className="text-green-400" size={24} />}
                        color="border-green-500"
                    />
                    <StatCard
                        title="System Health"
                        value="100%"
                        icon={<Activity className="text-purple-400" size={24} />}
                        color="border-purple-500"
                    />
                </div>

                <h2 className="text-2xl font-bold mb-4 text-gray-100">User Management</h2>
                <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-700 text-gray-300">
                                <tr>
                                    <th className="p-4">ID</th>
                                    <th className="p-4">Username</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Role</th>
                                    <th className="p-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {users.map(user => (
                                    <tr key={user.id} className="hover:bg-gray-700/50 transition-colors">
                                        <td className="p-4 text-gray-400">#{user.id}</td>
                                        <td className="p-4 font-medium text-white">{user.username}</td>
                                        <td className="p-4 text-gray-400">{user.email}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'ADMIN' ? 'bg-red-900/50 text-red-400 border border-red-800' : 'bg-blue-900/50 text-blue-400 border border-blue-800'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs ${user.active ? 'text-green-400' : 'text-red-400'}`}>
                                                {user.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {users.length === 0 && !loading && (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">No users found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, color }) {
    return (
        <div className={`bg-gray-800 p-6 rounded-lg border-l-4 ${color} shadow-lg`}>
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-gray-400 text-sm uppercase tracking-wider">{title}</h3>
                {icon}
            </div>
            <p className="text-3xl font-bold text-white">{value}</p>
        </div>
    )
}
