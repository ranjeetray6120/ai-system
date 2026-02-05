import { useState } from 'react';
import api from '../api/axios';
import { Layers, Loader, Volume2, Image as ImageIcon } from 'lucide-react';

export default function BatchGenerator() {
    const [text, setText] = useState('');
    const [prompt, setPrompt] = useState('');

    const [audioUrl, setAudioUrl] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);

    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState(null);

    const handleBatchGenerate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setAudioUrl(null);
        setImageUrl(null);
        setProgress(0);

        // Simulated progress
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 90) return prev;
                return prev + 5;
            });
        }, 500);

        try {
            // Execute both requests in parallel
            const [ttsResponse, imageResponse] = await Promise.all([
                api.post('/media/tts', { text }, { responseType: 'blob' }),
                api.post('/media/image', { prompt }, { responseType: 'blob' })
            ]);

            setAudioUrl(URL.createObjectURL(ttsResponse.data));
            setImageUrl(URL.createObjectURL(imageResponse.data));
            setProgress(100);
        } catch (err) {
            console.error(err);
            setError("Batch generation failed. One or both services encountered an error.");
            setProgress(0);
        } finally {
            clearInterval(interval);
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-yellow-400">
                <Layers /> Multi-Gen (Batch Mode)
            </h3>

            <form onSubmit={handleBatchGenerate} className="space-y-6">

                {/* TTS Input */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-blue-400 font-medium">
                        <Volume2 size={16} /> Text for Audio
                    </label>
                    <textarea
                        className="w-full bg-gray-700 rounded p-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
                        rows="2"
                        placeholder="Enter text to speak..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                    />
                </div>

                {/* Image Input */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-green-400 font-medium">
                        <ImageIcon size={16} /> Prompt for Image
                    </label>
                    <input
                        type="text"
                        className="w-full bg-gray-700 rounded p-3 text-white outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Describe the image..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-yellow-600 py-3 rounded font-bold hover:bg-yellow-500 disabled:opacity-50 flex justify-center items-center gap-2 transition-colors"
                >
                    {loading && <Loader className="animate-spin h-5 w-5" />}
                    {loading ? 'Generating Both...' : 'Generate Both Simultaneously'}
                </button>

                {/* Progress Bar */}
                {loading && (
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden mt-4">
                        <div
                            className="bg-yellow-500 h-3 rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                        <p className="text-xs text-center text-gray-400 mt-1">{progress}%</p>
                    </div>
                )}
            </form>

            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

            {/* Results Grid */}
            {(audioUrl || imageUrl) && (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-700 pt-6">

                    {/* Audio Result */}
                    {audioUrl && (
                        <div className="bg-gray-700/50 p-4 rounded border border-blue-500/30">
                            <h4 className="text-blue-400 mb-2 font-semibold flex items-center gap-2"><Volume2 size={18} /> Generated Audio</h4>
                            <audio controls src={audioUrl} className="w-full" />
                        </div>
                    )}

                    {/* Image Result */}
                    {imageUrl && (
                        <div className="bg-gray-700/50 p-4 rounded border border-green-500/30">
                            <h4 className="text-green-400 mb-2 font-semibold flex items-center gap-2"><ImageIcon size={18} /> Generated Image</h4>
                            <img src={imageUrl} alt="Batch Generated" className="w-full rounded shadow-lg" />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
