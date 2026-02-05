import { useState } from 'react';
import api from '../api/axios';
import { Image as ImageIcon, Loader, Download } from 'lucide-react';

export default function ImageForm() {
    const [prompt, setPrompt] = useState('');
    const [imageUrl, setImageUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [progress, setProgress] = useState(0);
    const [resolution, setResolution] = useState('standard');

    const handleGenerate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setImageUrl(null);
        setProgress(0);

        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 95) return prev;
                return prev + 5;
            });
        }, 800);

        try {
            const payload = { prompt };
            if (resolution === '4k') {
                payload.width = 3840;
                payload.height = 2160;
                payload.upscale = true;
            }

            const response = await api.post('/media/image', payload, { responseType: 'blob' });
            const url = URL.createObjectURL(response.data);
            setImageUrl(url);
            setProgress(100);
        } catch (err) {
            if (err.code === 'ECONNABORTED') {
                setError('Generation timed out. Please try again with a simpler prompt or shorter duration.');
            } else {
                setError(err.response?.data?.message || 'Failed to generate image.');
            }
            console.error(err);
            setProgress(0);
        } finally {
            clearInterval(interval);
            setLoading(false);
        }
    };

    const handleDownload = () => {
        if (!imageUrl) return;
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `generated-image-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-green-400">
                <ImageIcon /> Text to Image
            </h3>
            <form onSubmit={handleGenerate} className="space-y-4">
                <input
                    type="text"
                    className="w-full bg-gray-700 rounded p-3 text-white outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Describe the image..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    required
                />

                <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-400">Resolution</label>
                    <select
                        value={resolution}
                        onChange={(e) => setResolution(e.target.value)}
                        className="w-full bg-gray-700 rounded p-2 text-white outline-none focus:ring-2 focus:ring-green-500 border-none"
                    >
                        <option value="standard">Standard (Square)</option>
                        <option value="4k">4K Ultra HD (16:9)</option>
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 py-2 rounded font-semibold hover:bg-green-500 disabled:opacity-50 flex justify-center items-center gap-2"
                >
                    {loading && <Loader className="animate-spin h-4 w-4" />}
                    {loading ? 'Generatin...' : 'Generate Image'}
                </button>

                {/* Progress Bar */}
                {loading && (
                    <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden mt-2">
                        <div
                            className="bg-green-500 h-2.5 rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                        <p className="text-xs text-center text-gray-400 mt-1">{progress}%</p>
                    </div>
                )}
            </form>
            {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
            {imageUrl && (
                <div className="mt-4 p-2 bg-gray-700 rounded space-y-3">
                    <img src={imageUrl} alt="Generated" className="w-full rounded" />
                    <button
                        onClick={handleDownload}
                        className="w-full bg-gray-600 hover:bg-gray-500 py-2 rounded font-semibold flex justify-center items-center gap-2 transition-colors"
                    >
                        <Download size={18} /> Download Image
                    </button>
                </div>
            )}
        </div>
    );
}
