import { useState, useEffect } from 'react';
import { getProfile, getApiKeys, createApiKey, deleteApiKey } from '../api/user';
import { Key, Copy, Plus, Trash, Loader } from 'lucide-react';

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [keys, setKeys] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newKeyName, setNewKeyName] = useState('');
    const [creating, setCreating] = useState(false);
    const [msg, setMsg] = useState('');
    const [codeTab, setCodeTab] = useState('curl');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [profileData, keysData] = await Promise.all([getProfile(), getApiKeys()]);
            setProfile(profileData);
            setKeys(keysData);

            // Auto Update LocalStorage if we have keys, use the first one as default for the session
            if (keysData.length > 0) {
                localStorage.setItem('apiKey', keysData[0].key);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateKey = async (e) => {
        e.preventDefault();
        if (!newKeyName.trim()) return;
        setCreating(true);
        try {
            const newKey = await createApiKey(newKeyName);
            setKeys([...keys, newKey]);
            setNewKeyName(''); // Reset input
            setMsg("New API Key generated!");
            setTimeout(() => setMsg(''), 3000);
        } catch (err) {
            setMsg("Failed to generate key");
        } finally {
            setCreating(false);
        }
    };

    const handleDeleteKey = async (id) => {
        if (!confirm("Are you sure? This action cannot be undone.")) return;
        try {
            await deleteApiKey(id);
            setKeys(keys.filter(k => k.id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setMsg("Copied to clipboard!");
        setTimeout(() => setMsg(''), 3000);
    };

    if (loading) return <div className="text-white">Loading Profile...</div>;

    return (
        <div className="space-y-6">
            {/* Profile Info */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg text-white border border-gray-700">
                <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-yellow-400">
                    <Key /> User Profile
                </h3>
                <div className="mb-4">
                    <p className="text-gray-400 text-sm">Username: <span className="text-white font-medium">{profile?.username}</span></p>
                    <p className="text-gray-400 text-sm">Role: <span className="text-white font-medium">{profile?.role}</span></p>
                </div>
            </div>

            {/* Create Key Section */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg text-white border border-gray-700">
                <h3 className="text-lg font-bold mb-4 text-blue-400">Generate New API Key</h3>
                <form onSubmit={handleCreateKey} className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Enter Key Name (e.g. My App)"
                        className="flex-1 bg-gray-900 border border-gray-600 rounded p-2 text-white"
                        value={newKeyName}
                        onChange={e => setNewKeyName(e.target.value)}
                        required
                    />
                    <button
                        type="submit"
                        disabled={creating}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded font-bold flex items-center gap-2"
                    >
                        {creating ? <Loader className="animate-spin" size={16} /> : <Plus size={16} />}
                        Generate
                    </button>
                </form>
                {msg && <p className="mt-2 text-green-400 text-sm animate-pulse">{msg}</p>}
            </div>

            {/* Keys List */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">My API Keys</h3>
                {keys.length === 0 && <p className="text-gray-500">No API Keys found.</p>}

                {keys.map(key => (
                    <div key={key.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex flex-col md:flex-row justify-between md:items-center gap-4">
                        <div>
                            <h4 className="font-bold text-lg text-white">{key.name}</h4>
                            <p className="text-xs text-gray-500">Created: {new Date(key.createdAt).toLocaleDateString()}</p>
                        </div>

                        <div className="flex-1 md:mx-4">
                            <code className="block bg-black/30 p-2 rounded text-green-400 font-mono text-sm break-all">
                                {key.key}
                            </code>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => copyToClipboard(key.key)}
                                className="p-2 bg-gray-700 hover:bg-gray-600 rounded text-gray-300"
                                title="Copy Key"
                            >
                                <Copy size={16} />
                            </button>
                            <button
                                onClick={() => handleDeleteKey(key.id)}
                                className="p-2 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded"
                                title="Revoke Key"
                            >
                                <Trash size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* API Usage Guide */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 mt-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="text-blue-400">⚡</span> API Integration Guide
                </h3>

                <div className="space-y-6">
                    {/* Authentication */}
                    <section>
                        <h4 className="text-lg font-semibold text-gray-300 mb-2">Authentication</h4>
                        <p className="text-gray-400 mb-2">Include your API Key in the <code className="text-yellow-400 bg-gray-900 px-1 rounded">X-API-KEY</code> header for all requests.</p>
                    </section>

                    {/* Endpoints */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-900 p-4 rounded border border-gray-700">
                            <h5 className="font-bold text-blue-400 mb-1">Text to Speech</h5>
                            <code className="text-sm block mb-2 text-gray-400">POST /api/media/tts</code>
                            <pre className="bg-black p-2 rounded text-xs text-green-400 overflow-x-auto">
                                {`{
  "text": "Hello world"
}`}
                            </pre>
                        </div>
                        <div className="bg-gray-900 p-4 rounded border border-gray-700">
                            <h5 className="font-bold text-green-400 mb-1">Text to Image</h5>
                            <code className="text-sm block mb-2 text-gray-400">POST /api/media/image</code>
                            <pre className="bg-black p-2 rounded text-xs text-green-400 overflow-x-auto">
                                {`{
  "prompt": "A futuristic city"
}`}
                            </pre>
                        </div>
                    </section>

                    {/* Code Examples */}
                    <section>
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="text-lg font-semibold text-gray-300">Code Examples</h4>
                            <div className="flex bg-gray-900 rounded p-1 gap-1">
                                {['curl', 'python', 'js'].map(tab => (
                                    <button
                                        key={tab}
                                        onClick={() => setCodeTab(tab)}
                                        className={`px-3 py-1 rounded text-xs font-bold uppercase transition-colors ${codeTab === tab
                                            ? 'bg-blue-600 text-white shadow'
                                            : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                                            }`}
                                    >
                                        {tab === 'js' ? 'JavaScript' : tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 relative">
                            <div className="absolute top-2 right-2">
                                <button
                                    onClick={() => copyToClipboard(
                                        codeTab === 'curl' ? `curl -X POST ${import.meta.env.VITE_BASE_API}/media/image \\
  -H "Content-Type: application/json" \\
  -H "X-API-KEY: ${keys.length > 0 ? keys[0].key : 'YOUR_API_KEY'}" \\
  -d '{"prompt": "A happy robot"}'` :
                                            codeTab === 'python' ? `import requests

url = "${import.meta.env.VITE_BASE_API}/media/tts"
headers = {
    "X-API-KEY": "${keys.length > 0 ? keys[0].key : 'YOUR_API_KEY'}",
    "Content-Type": "application/json"
}
data = {"text": "Hello from Python!"}

response = requests.post(url, json=data, headers=headers)
with open("output.wav", "wb") as f:
    f.write(response.content)` :
                                                `const url = "${import.meta.env.VITE_BASE_API}/media/image";
const apiKey = "${keys.length > 0 ? keys[0].key : 'YOUR_API_KEY'}";

fetch(url, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-API-KEY": apiKey
    },
    body: JSON.stringify({ prompt: "A cool logo" })
})
.then(response => response.blob())
.then(blob => {
    // Handle image blob
    console.log("Image received");
});`
                                    )}
                                    className="p-1.5 bg-gray-800 text-gray-400 hover:text-white rounded hover:bg-gray-700 transition"
                                    title="Copy Code"
                                >
                                    <Copy size={14} />
                                </button>
                            </div>

                            {codeTab === 'curl' && (
                                <pre className="p-4 text-sm text-green-400 overflow-x-auto font-mono leading-relaxed">
                                    {`curl -X POST http://localhost:8080/api/media/image \\
  -H "Content-Type: application/json" \\
  -H "X-API-KEY: ${keys.length > 0 ? keys[0].key : 'YOUR_API_KEY'}" \\
  -d '{"prompt": "A happy robot"}'`}
                                </pre>
                            )}

                            {codeTab === 'python' && (
                                <pre className="p-4 text-sm text-blue-300 overflow-x-auto font-mono leading-relaxed">
                                    {`import requests

url = "http://localhost:8080/api/media/tts"
headers = {
    "X-API-KEY": "${keys.length > 0 ? keys[0].key : 'YOUR_API_KEY'}",
    "Content-Type": "application/json"
}
data = {"text": "Hello from Python!"}

response = requests.post(url, json=data, headers=headers)
with open("output.wav", "wb") as f:
    f.write(response.content)`}
                                </pre>
                            )}

                            {codeTab === 'js' && (
                                <pre className="p-4 text-sm text-yellow-300 overflow-x-auto font-mono leading-relaxed">
                                    {`const url = "${import.meta.env.VITE_BASE_API || 'http://localhost:8080/api'}/media/image";
const apiKey = "${keys.length > 0 ? keys[0].key : 'YOUR_API_KEY'}";

fetch(url, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-API-KEY": apiKey
    },
    body: JSON.stringify({ prompt: "A cool logo" })
})
.then(response => response.blob())
.then(blob => {
    // Handle image blob
    console.log("Image received");
});`}
                                </pre>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
