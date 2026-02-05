import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon } from 'lucide-react';
import TTSForm from '../components/TTSForm';
import ImageForm from '../components/ImageForm';
import VideoForm from '../components/VideoForm'; // Import VideoForm
import BatchGenerator from '../components/BatchGenerator';
import Profile from '../components/Profile';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('tts');
    const [userStats, setUserStats] = useState({ generatedImages: 0, generatedAudios: 0, generatedVideos: 0 });
    const navigate = useNavigate();
    const username = localStorage.getItem('username');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                // Assuming you have an axios instance or just use fetch
                const response = await fetch(`${import.meta.env.VITE_BASE_API || '/api'}/user/me`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setUserStats({
                        generatedImages: data.generatedImages || 0,
                        generatedAudios: data.generatedAudios || 0,
                        generatedVideos: data.generatedVideos || 0
                    });
                }
            } catch (err) {
                console.error("Failed to fetch stats", err);
            }
        };
        fetchStats();
    }, []);

    // Simple role check (in reality, verify token content or /me endpoint)
    // For UI convenience, we assume all users can see profile.

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('apiKey');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Navbar */}
            <nav className="bg-gray-800 p-4 shadow-md flex justify-between items-center sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        AI Gen
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-gray-300">
                        <UserIcon size={16} />
                        <span className="hidden sm:inline">{username}</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-red-500/10 text-red-400 px-3 py-1 rounded hover:bg-red-500/20 transition-colors"
                    >
                        <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </nav>

            {/* Content */}
            <div className="container mx-auto p-4 md:p-8">
                {/* Usage Stats (Progress Bars) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <UsageCard title="Images Generated" count={userStats.generatedImages} limit={100} color="bg-blue-500" />
                    <UsageCard title="Audio Generated" count={userStats.generatedAudios} limit={100} color="bg-purple-500" />
                    <UsageCard title="Videos Generated" count={userStats.generatedVideos} limit={100} color="bg-pink-500" />
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-700 pb-2">
                    <TabButton id="tts" label="Text to Speech" active={activeTab} set={setActiveTab} />
                    <TabButton id="image" label="Text to Image" active={activeTab} set={setActiveTab} />
                    <TabButton id="multi" label="Multi-Gen" active={activeTab} set={setActiveTab} />
                    <TabButton id="video" label="Image+Audio to Video" active={activeTab} set={setActiveTab} />
                    <TabButton id="profile" label="Profile & Keys" active={activeTab} set={setActiveTab} />
                </div>

                {/* Panels */}
                <div className="max-w-3xl mx-auto">
                    <div className="transition-all duration-300">
                        {activeTab === 'tts' && <TTSForm />}
                        {activeTab === 'image' && <ImageForm />}
                        {activeTab === 'multi' && <BatchGenerator />}
                        {activeTab === 'video' && <VideoForm />}
                        {activeTab === 'profile' && <Profile />}
                    </div>
                </div>
            </div>
        </div>
    );
}

function TabButton({ id, label, active, set }) {
    const isActive = active === id;
    return (
        <button
            onClick={() => set(id)}
            className={`px-4 py-2 rounded-t-lg transition-colors ${isActive
                ? 'bg-gray-800 text-blue-400 font-bold border-b-2 border-blue-400'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }`}
        >
            {label}
        </button>
    )
}

function UsageCard({ title, count, limit, color }) {
    const percentage = Math.min((count / limit) * 100, 100);

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700">
            <div className="flex justify-between items-end mb-2">
                <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
                <span className="text-white font-bold text-lg">{count} <span className="text-gray-500 text-sm">/ {limit}</span></span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
                <div
                    className={`h-2.5 rounded-full ${color} transition-all duration-500 ease-out`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
            <div className="text-right mt-1">
                <span className="text-xs text-gray-500">{percentage.toFixed(0)}% used</span>
            </div>
        </div>
    );
}
