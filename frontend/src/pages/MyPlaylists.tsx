import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import type { Playlist } from '../types/index';
import { ListMusic as PlaylistIconLucide, Plus, Trash2 } from 'lucide-react';

const MyPlaylists = () => {
    const [playlists, setPlaylists] = useState<Playlist[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get<Playlist[]>('/playlists')
            .then((res) => {
                setPlaylists(res.data);
                setLoading(false);
            })
            .catch((err: any) => {
                console.error('Failed to load playlists:', err.response?.data?.message || err.message);
                setLoading(false);
            });
    }, []);

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!window.confirm('Are you sure you want to delete this playlist?')) return;
        try {
            await api.delete(`/playlists/${id}`);
            setPlaylists(playlists.filter((p) => p._id !== id));
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to delete playlist');
        }
    };

    return (
        <div className="my-playlists-page">
            <div className="page-header">
                <div className="header-content">
                    <h1 className="page-title">My Playlists</h1>
                    <p className="page-subtitle">{playlists.length} playlists</p>
                </div>
                <Link to="/playlists/create" className="btn-create">
                    <Plus size={20} /> New Playlist
                </Link>
            </div>

            {loading ? (
                <div className="loading">Loading playlists...</div>
            ) : playlists.length === 0 ? (
                <div className="empty-state">
                    <PlaylistIconLucide size={64} className="empty-icon" />
                    <p>No playlists yet</p>
                    <Link to="/playlists/create" className="btn-primary">Create your first playlist</Link>
                </div>
            ) : (
                <div className="playlists-grid">
                    {playlists.map((playlist) => (
                        <div key={playlist._id} className="playlist-item">
                            <Link to={`/playlists/${playlist._id}`} className="playlist-link">
                                <div className="playlist-thumbnail">
                                    <div className="album-placeholder">
                                        {playlist.name.charAt(0).toUpperCase()}
                                    </div>
                                </div>
                                <div className="playlist-info">
                                    <h3 className="playlist-name">{playlist.name}</h3>
                                    <div className="playlist-meta">{playlist.songs.length} songs</div>
                                </div>
                            </Link>
                            <button
                                className="delete-btn"
                                onClick={(e) => handleDelete(playlist._id, e)}
                                aria-label="Delete playlist"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyPlaylists;

const style = document.createElement('style');
style.textContent = `
    .my-playlists-page { max-width: 1200px; margin: 0 auto; padding: 0 32px 32px; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    .header-content { display: flex; flex-direction: column; gap: 8px; }
    .page-title { font-size: 2rem; font-weight: 800; color: #f8fafc; margin: 0; }
    .page-subtitle { font-size: 1rem; color: #94a3b8; margin: 0; }
    .btn-create { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 0.95rem; transition: all 0.2s; }
    .btn-create:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4); }
    .playlists-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
    .playlist-item { background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 20px; padding: 20px; display: flex; align-items: center; gap: 20px; transition: all 0.3s; position: relative; }
    .playlist-item:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(168, 85, 247, 0.3); }
    .playlist-thumbnail { width: 80px; height: 80px; border-radius: 16px; background: linear-gradient(135deg, #1a1a2e, #2a2a4e); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .album-placeholder { width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #a855f7, #3b82f6); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 1.25rem; }
    .playlist-info { flex: 1; min-width: 0; }
    .playlist-name { font-size: 1.1rem; font-weight: 700; color: #f8fafc; margin: 0 0 6px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .playlist-meta { font-size: 0.9rem; color: #94a3b8; font-weight: 500; }
    .playlist-link { text-decoration: none; color: inherit; display: flex; align-items: center; gap: 20px; width: 100%; }
    .delete-btn { position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 8px; border: none; background: rgba(255, 255, 255, 0.05); color: #94a3b8; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; opacity: 0; }
    .playlist-item:hover .delete-btn { opacity: 1; }
    .delete-btn:hover { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
    .loading { display: flex; justify-content: center; padding: 60px 20px; color: #94a3b8; }
    .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; color: #94a3b8; text-align: center; }
    .empty-icon { color: #64748b; margin-bottom: 16px; }
    .btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 0.95rem; transition: all 0.2s; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4); }
`;
document.head.appendChild(style);