import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Music, ArrowLeft } from 'lucide-react';

const AddSong = () => {
    const [formData, setFormData] = useState({ title: '', artist: '', album: '', duration: '', url: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (key: string, value: string) => {
        setFormData({ ...formData, [key]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const songData = {
                title: formData.title,
                artist: formData.artist,
                album: formData.album || undefined,
                duration: formData.duration ? parseInt(formData.duration) : undefined,
                url: formData.url || undefined,
            };
            await api.post('/songs', songData);
            navigate('/songs');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to add song');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="add-song-page">
            <div className="page-header">
                <ArrowLeft size={20} className="back-icon" onClick={() => navigate(-1)} />
                <div className="header-content">
                    <h1 className="page-title">Add Song</h1>
                    <p className="page-subtitle">Add a new song to your library</p>
                </div>
            </div>
            {error && (
                <div className="auth-error">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="add-song-form">
                <div className="form-group">
                    <label className="form-label">Title *</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Enter song title"
                        value={formData.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        required
                        maxLength={200}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Artist *</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Enter artist name"
                        value={formData.artist}
                        onChange={(e) => handleChange('artist', e.target.value)}
                        required
                        maxLength={200}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Album</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Enter album name"
                        value={formData.album}
                        onChange={(e) => handleChange('album', e.target.value)}
                        maxLength={200}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Duration (seconds)</label>
                    <input
                        type="number"
                        className="form-input"
                        placeholder="Duration in seconds"
                        value={formData.duration}
                        onChange={(e) => handleChange('duration', e.target.value)}
                        min="0"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">URL</label>
                    <input
                        type="url"
                        className="form-input"
                        placeholder="https://example.com/song.mp3"
                        value={formData.url}
                        onChange={(e) => handleChange('url', e.target.value)}
                    />
                </div>
                <button type="submit" className="btn-add-song" disabled={isLoading}>
                    {isLoading ? 'Adding...' : <><Music size={20} /> Add Song</>}
                </button>
            </form>
        </div>
    );
};

export default AddSong;

const style = document.createElement('style');
style.textContent = `
    .add-song-page { max-width: 600px; margin: 0 auto; padding: 0 32px 32px; }
    .page-header { display: flex; align-items: center; gap: 16px; margin-bottom: 32px; }
    .back-icon { color: #94a3b8; cursor: pointer; }
    .back-icon:hover { color: #f8fafc; }
    .header-content { display: flex; flex-direction: column; gap: 8px; }
    .page-title { font-size: 2rem; font-weight: 800; color: #f8fafc; margin: 0; }
    .page-subtitle { font-size: 1rem; color: #94a3b8; margin: 0; }
    .auth-error { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #f87171; padding: 12px 16px; border-radius: 10px; font-size: 0.9rem; margin-bottom: 24px; }
    .add-song-form { display: flex; flex-direction: column; gap: 20px; }
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-label { font-size: 0.875rem; font-weight: 600; color: #cbd5e1; }
    .form-input { width: 100%; padding: 12px 16px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; color: #f8fafc; font-size: 14px; outline: none; transition: all 0.2s; }
    .form-input:focus { border-color: #a855f7; background: rgba(255, 255, 255, 0.08); }
    .btn-add-song { width: 100%; padding: 14px; border-radius: 10px; border: none; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; font-size: 1rem; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.2s; }
    .btn-add-song:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4); }
    .btn-add-song:disabled { opacity: 0.7; cursor: not-allowed; }
`;
document.head.appendChild(style);