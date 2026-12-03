import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Music, ArrowLeft } from 'lucide-react';

const CreatePlaylist = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const res = await api.post('/playlists', { name, description });
            navigate(`/playlists/${res.data._id}`);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to create playlist');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="create-playlist-page">
            <div className="page-header">
                <ArrowLeft size={20} className="back-icon" />
                <div className="header-content">
                    <h1 className="page-title">Create Playlist</h1>
                    <p className="page-subtitle">Create a new playlist for your music</p>
                </div>
            </div>
            {error && (
                <div className="auth-error">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="create-form">
                <div className="form-group">
                    <label className="form-label">Playlist Name</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="e.g., Workout Mix"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        maxLength={100}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Description (optional)</label>
                    <textarea
                        className="form-textarea"
                        placeholder="Tell us about this playlist..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                    />
                </div>
                <button type="submit" className="btn-create" disabled={isLoading}>
                    {isLoading ? 'Creating...' : <><Music size={20} /> Create Playlist</>}
                </button>
            </form>
        </div>
    );
};

export default CreatePlaylist;

const style = document.createElement('style');
style.textContent = `
    .create-playlist-page { max-width: 600px; margin: 0 auto; padding: 0 32px 32px; }
    .page-header { display: flex; align-items: center; gap: 16px; margin-bottom: 32px; }
    .back-icon { color: #94a3b8; cursor: pointer; }
    .back-icon:hover { color: #f8fafc; }
    .header-content { display: flex; flex-direction: column; gap: 8px; }
    .page-title { font-size: 2rem; font-weight: 800; color: #f8fafc; margin: 0; }
    .page-subtitle { font-size: 1rem; color: #94a3b8; margin: 0; }
    .auth-error { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #f87171; padding: 12px 16px; border-radius: 10px; font-size: 0.9rem; margin-bottom: 24px; }
    .create-form { display: flex; flex-direction: column; gap: 20px; }
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-label { font-size: 0.875rem; font-weight: 600; color: #cbd5e1; }
    .form-input { width: 100%; padding: 12px 16px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; color: #f8fafc; font-size: 14px; outline: none; transition: all 0.2s; }
    .form-input:focus { border-color: #a855f7; background: rgba(255, 255, 255, 0.08); }
    .form-textarea { width: 100%; padding: 12px 16px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; color: #f8fafc; font-size: 14px; outline: none; transition: all 0.2s; resize: vertical; }
    .form-textarea:focus { border-color: #a855f7; background: rgba(255, 255, 255, 0.08); }
    .btn-create { width: 100%; padding: 14px; border-radius: 10px; border: none; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; font-size: 1rem; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.2s; }
    .btn-create:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4); }
    .btn-create:disabled { opacity: 0.7; cursor: not-allowed; }
`;
document.head.appendChild(style);