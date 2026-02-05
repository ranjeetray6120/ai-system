import { Link } from 'react-router-dom';
import { Mic, Image, Video, ShieldCheck, Zap, Code } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Hero Section */}
            <header className="container mx-auto px-6 py-16 text-center">
                <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
                    AI Media Generator
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10">
                    The ultimate developer portfolio project. Generate Speech, Images, and Videos using local AI models.
                    Secure access with API Keys.
                </p>
                <div className="flex justify-center gap-6">
                    <Link
                        to="/register"
                        className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold text-lg transition-transform transform hover:scale-105"
                    >
                        Get Started
                    </Link>
                    <Link
                        to="/login"
                        className="px-8 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg font-bold text-lg transition-transform transform hover:scale-105"
                    >
                        Login
                    </Link>
                </div>
            </header>

            {/* Features Grid */}
            <section className="container mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-center mb-12 text-white">Power Features</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Mic className="w-12 h-12 text-blue-400" />}
                        title="Text to Speech"
                        desc="Convert text into lifelike speech using the local SpeechT5 model."
                    />
                    <FeatureCard
                        icon={<Image className="w-12 h-12 text-green-400" />}
                        title="Text to Image"
                        desc="Generate stunning visuals from prompts using Stable Diffusion."
                    />
                    <FeatureCard
                        icon={<Video className="w-12 h-12 text-purple-400" />}
                        title="Image to Video"
                        desc="Combine images and audio to create engaging video content."
                    />
                </div>
            </section>

            {/* Tech Stack / Details */}
            <section className="bg-gray-800 py-16">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-8">Built With Modern Tech</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        <TechCard title="React + Vite" icon={<Code />} />
                        <TechCard title="Spring Boot" icon={<Zap />} />
                        <TechCard title="Python AI" icon={<Code />} />
                        <TechCard title="JWT + API Keys" icon={<ShieldCheck />} />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="text-center py-8 text-gray-500 border-t border-gray-800">
                <p>© 2026 AI Media Gen Portfolio. All rights reserved.</p>
            </footer>
        </div>
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="bg-gray-800 p-8 rounded-xl hover:bg-gray-750 transition-colors border border-gray-700">
            <div className="mb-4">{icon}</div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-400">{desc}</p>
        </div>
    );
}

function TechCard({ title, icon }) {
    return (
        <div className="flex items-center justify-center gap-3 p-4 bg-gray-700/50 rounded-lg">
            <span className="text-gray-400">{icon}</span>
            <span className="font-semibold">{title}</span>
        </div>
    )
}
