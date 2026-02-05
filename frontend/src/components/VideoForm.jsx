import { useState } from 'react';
import api from '../api/axios';
import { Video, Loader, Upload, Download } from 'lucide-react';

export default function VideoForm() {
    const [imageFile, setImageFile] = useState(null);
    const [audioFile, setAudioFile] = useState(null);
    const [videoUrl, setVideoUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [progress, setProgress] = useState(0);

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!imageFile || !audioFile) {
            setError("Please upload both Image and Audio files.");
            return;
        }

        setLoading(true);
        setError(null);
        setVideoUrl(null);
        setProgress(0);

        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 95) return prev;
                return prev + 2; // Slower for video
            });
        }, 1000);

        const formData = new FormData();
        formData.append('image_file', imageFile);
        formData.append('audio_file', audioFile);

        try {
            // Note: Backend endpoint uses @RequestParam or @RequestPart, ensure matching
            // Backend (Spring Boot) expects 'image_file' and 'audio_file' logic in MediaController?
            // Wait, MediaController.java (Step 591) for Video was "Note: Video endpoint requires multipart handling, simplified here" 
            // I DID NOT IMPLEMENT THE VIDEO ENDPOINT IN JAVA YET. I only left a comment.
            // I need to Fix the Backend Video Endpoint FIRST or concurrent with this.

            // Assuming it will be /api/media/video
            const response = await api.post('/media/video', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                responseType: 'blob'
            });
            const url = URL.createObjectURL(response.data);
            setVideoUrl(url);
            setProgress(100);
        } catch (err) {
            if (err.code === 'ECONNABORTED') {
                setError('Video generation timed out. This often happens for large files.');
            } else {
                setError(err.response?.data?.message || 'Failed to generate video. Ensure backend supports multipart.');
            }
            console.error(err);
            setProgress(0);
        } finally {
            clearInterval(interval);
            setLoading(false);
        }
    };

    const handleDownload = () => {
        if (!videoUrl) return;
        const link = document.createElement('a');
        link.href = videoUrl;
        link.download = `generated-video-${Date.now()}.mp4`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-purple-400">
                <Video /> Image + Audio to Video
            </h3>
            <form onSubmit={handleGenerate} className="space-y-4">

                {/* Image Upload */}
                <div className="border-2 border-dashed border-gray-600 rounded p-4 text-center cursor-pointer hover:border-purple-500 transition-colors">
                    <label className="cursor-pointer block">
                        <Upload className="mx-auto text-gray-400 mb-2" />
                        <span className="text-gray-300 block">{imageFile ? imageFile.name : "Upload Image (.jpg, .png)"}</span>
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => setImageFile(e.target.files[0])}
                        />
                    </label>
                </div>

                {/* Audio Upload */}
                <div className="border-2 border-dashed border-gray-600 rounded p-4 text-center cursor-pointer hover:border-purple-500 transition-colors">
                    <label className="cursor-pointer block">
                        <Upload className="mx-auto text-gray-400 mb-2" />
                        <span className="text-gray-300 block">{audioFile ? audioFile.name : "Upload Audio (.wav, .mp3)"}</span>
                        <input
                            type="file"
                            accept="audio/*"
                            className="hidden"
                            onChange={(e) => setAudioFile(e.target.files[0])}
                        />
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-purple-600 py-2 rounded font-semibold hover:bg-purple-500 disabled:opacity-50 flex justify-center items-center gap-2"
                >
                    {loading && <Loader className="animate-spin h-4 w-4" />}
                    {loading ? 'Rendering Video...' : 'Generate Video'}
                </button>

                {/* Progress Bar */}
                {loading && (
                    <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden mt-2">
                        <div
                            className="bg-purple-500 h-2.5 rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                        <p className="text-xs text-center text-gray-400 mt-1">{progress}%</p>
                    </div>
                )}
            </form>
            {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
            {videoUrl && (
                <div className="mt-4 p-2 bg-gray-700 rounded space-y-3">
                    <video controls src={videoUrl} className="w-full rounded" />
                    <button
                        onClick={handleDownload}
                        className="w-full bg-gray-600 hover:bg-gray-500 py-2 rounded font-semibold flex justify-center items-center gap-2 transition-colors"
                    >
                        <Download size={18} /> Download Video
                    </button>
                </div>
            )}
        </div>
    );
}
