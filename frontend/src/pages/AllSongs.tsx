import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import type { Song } from '../types/index';
import SongCard from '../components/common/SongCard';
import { Music, Search, Plus, Edit2, Trash2 } from 'lucide-react';

const AllSongs = () => {
    const [songs, setSongs] = useState<Song[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        api.get<Song[]>('/songs')
            .then((res) => {
                setSongs(res.data);
                setLoading(false);
            })
            .catch((err: any) => {
                console.error('Failed to load songs:', err.response?.data?.message || err.message);
                setLoading(false);
            });
    }, []);

    const filteredSongs = songs.filter((song) =>
        song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!window.confirm('Are you sure you want to delete this song?')) return;
        try {
            await api.delete(`/songs/${id}`);
            setSongs(songs.filter((s) => s._id !== id));
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to delete song');
        }
    };

    const handleEdit = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        navigate(`/songs/${id}/edit`);
    };

    return (
        <div className="all-songs-page">
            <div className="page-header">
                <div className="header-content">
                    <h1 className="page-title">All Songs</h1>
                    <p className="page-subtitle">{songs.length} songs in your library</p>
                </div>
                <div className="header-actions">
                    <Link to="/songs/add" className="btn-add-song">
                        <Plus size={18} /> Add Song
                    </Link>
                    <div className="search-bar">
                        <Search size={18} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search songs..."
                            className="search-input"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="loading">Loading songs...</div>
            ) : filteredSongs.length === 0 ? (
                <div className="empty-state">
                    <Music size={64} className="empty-icon" />
                    <p>No songs found</p>
                </div>
            ) : (
                <div className="songs-grid">
                    {filteredSongs.map((song) => (
                        <div key={song._id} className="song-card-full">
                            <SongCard key={song._id} song={song} showActions={false} />
                            <div className="song-actions-bar">
                                <button
                                    className="edit-song-btn"
                                    onClick={(e) => handleEdit(song._id || '', e)}
                                    title="Edit song"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    className="delete-song-btn"
                                    onClick={(e) => handleDelete(song._id || '', e)}
                                    title="Delete song"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AllSongs;

const style = document.createElement('style');
style.textContent = `
    .all-songs-page { max-width: 1200px; margin: 0 auto; padding: 0 32px 32px; }
    .page-header { margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 20px; }
    .header-content { display: flex; flex-direction: column; gap: 8px; flex: 1; }
    .page-title { font-size: 2rem; font-weight: 800; color: #f8fafc; margin: 0; }
    .page-subtitle { font-size: 1rem; color: #94a3b8; margin: 0; }
    .search-bar { position: relative; width: 100%; max-width: 400px; }
    .search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #94a3b8; width: 18px; height: 18px; }
    .search-input { width: 100%; padding: 12px 12px 12px 40px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; color: #f8fafc; font-size: 14px; outline: none; transition: all 0.2s; }
    .search-input:focus { border-color: #a855f7; background: rgba(255, 255, 255, 0.08); }
    .songs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
    .loading { display: flex; justify-content: center; padding: 60px 20px; color: #94a3b8; }
    .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; color: #94a3b8; text-align: center; }
    .empty-icon { color: #64748b; margin-bottom: 16px; }
    .header-actions { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
    .btn-add-song { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 0.95rem; transition: all 0.2s; }
    .btn-add-song:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4); }
    .song-card-full { position: relative; }
    .song-actions-bar { position: absolute; top: 12px; right: 12px; display: flex; gap: 8px; opacity: 0; transition: opacity 0.2s; }
    .song-card-full:hover .song-actions-bar { opacity: 1; }
    .edit-song-btn, .delete-song-btn { width: 32px; height: 32px; border-radius: 8px; border: none; background: rgba(255, 255, 255, 0.05); color: #94a3b8; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
    .edit-song-btn:hover { background: rgba(168, 85, 247, 0.15); color: #a855f7; }
    .delete-song-btn:hover { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
`;
document.head.appendChild(style);