import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import type { Playlist, Song } from '../types/index';
import { Music, Plus, Trash2, ArrowLeft, Play, Edit2 } from 'lucide-react';
import { usePlayer } from '../contexts/PlayerContext';
import { useAuth } from '../contexts/AuthContext';

const PlaylistDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { setCurrentSong, togglePlay } = usePlayer();
    const { addToFavorites } = useAuth();

    const [playlist, setPlaylist] = useState<Playlist | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [newSong, setNewSong] = useState({ title: '', artist: '', album: '', duration: '', url: '' });
    const [editMode, setEditMode] = useState(false);
    const [editName, setEditName] = useState('');
    const [editDesc, setEditDesc] = useState('');

    const handleUpdatePlaylist = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!id) return;
        try {
            const updateData: Record<string, any> = {};
            if (editName) updateData.name = editName;
            if (editDesc !== undefined) updateData.description = editDesc;
            await api.put(`/playlists/${id}`, updateData);
            setEditMode(false);
            api.get<Playlist>(`/playlists/${id}`).then((res) => setPlaylist(res.data));
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to update playlist');
        }
    };

    useEffect(() => {
        if (id) {
            api.get<Playlist>(`/playlists/${id}`)
                .then((res) => {
                    setPlaylist(res.data);
                    setLoading(false);
                })
                .catch((err: any) => {
                    setError(err.response?.data?.message || 'Failed to load playlist');
                    setLoading(false);
                });
        }
    }, [id]);

    const handleAddSong = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!id) return;
        try {
            const songData = {
                title: newSong.title,
                artist: newSong.artist,
                album: newSong.album || undefined,
                duration: newSong.duration ? parseInt(newSong.duration) : undefined,
                url: newSong.url || undefined,
            };
            await api.post(`/playlists/${id}/songs`, songData);
            setNewSong({ title: '', artist: '', album: '', duration: '', url: '' });
            api.get<Playlist>(`/playlists/${id}`).then((res) => setPlaylist(res.data));
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to add song');
        }
    };

    const handleRemoveSong = async (songId: string) => {
        if (!id) return;
        try {
            await api.delete(`/playlists/${id}/songs/${songId}`);
            api.get<Playlist>(`/playlists/${id}`).then((res) => setPlaylist(res.data));
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to remove song');
        }
    };

    const handlePlaySong = (song: Song) => {
        setCurrentSong(song);
        togglePlay();
    };

    const handleAddToFavorites = async (songId: string) => {
        try {
            await addToFavorites(songId);
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to add to favorites');
        }
    };

    if (loading) return <div className="loading">Loading playlist...</div>;
    if (!playlist) return <div className="error">{error}</div>;

    return (
        <div className="playlist-detail-page">
            <div className="page-header">
                <ArrowLeft size={20} className="back-icon" onClick={() => navigate(-1)} />
                <div className="header-content">
                    <div className="playlist-header-main">
                        <div className="playlist-thumbnail-large">
                            <div className="album-placeholder-detail">
                                {playlist.name.charAt(0).toUpperCase()}
                            </div>
                        </div>
                        <div className="playlist-header-info">
                            {editMode ? (
                                <div className="edit-playlist-form">
                                    <input
                                        type="text"
                                        className="edit-name-input"
                                        placeholder="Playlist name"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        defaultValue={playlist.name}
                                        autoFocus
                                    />
                                    <textarea
                                        className="edit-desc-input"
                                        placeholder="Description"
                                        value={editDesc}
                                        onChange={(e) => setEditDesc(e.target.value)}
                                        defaultValue={playlist.description || ''}
                                        rows={2}
                                    />
                                    <div className="edit-actions">
                                        <button type="submit" className="btn-save-playlist" onClick={handleUpdatePlaylist}>
                                            Save
                                        </button>
                                        <button type="button" className="btn-cancel-edit" onClick={() => setEditMode(false)}>
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="playlist-name-row">
                                        <h1 className="page-title">{playlist.name}</h1>
                                        <button className="edit-playlist-btn" onClick={() => { setEditName(playlist.name); setEditDesc(playlist.description || ''); setEditMode(true); }} title="Edit playlist">
                                            <Edit2 size={18} />
                                        </button>
                                    </div>
                                    {playlist.description && <p className="page-subtitle">{playlist.description}</p>}
                                    <div className="playlist-stats">
                                        <span>{playlist.songs.length} songs</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="content-wrapper">
                <div className="add-song-form">
                    <h3 className="form-title">Add Song to Playlist</h3>
                    <form onSubmit={handleAddSong} className="add-song-form-inner">
                        <div className="form-row">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Song title"
                                value={newSong.title}
                                onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Artist"
                                value={newSong.artist}
                                onChange={(e) => setNewSong({ ...newSong, artist: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Album (optional)"
                                value={newSong.album}
                                onChange={(e) => setNewSong({ ...newSong, album: e.target.value })}
                            />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Duration (sec)"
                                value={newSong.duration}
                                onChange={(e) => setNewSong({ ...newSong, duration: e.target.value })}
                            />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="URL (optional)"
                                value={newSong.url}
                                onChange={(e) => setNewSong({ ...newSong, url: e.target.value })}
                            />
                            <button type="submit" className="btn-add-song">
                                <Plus size={18} /> Add
                            </button>
                        </div>
                    </form>
                </div>

                <div className="songs-section">
                    <h3 className="section-title">Songs ({playlist.songs.length})</h3>
                    <div className="songs-list">
                        {playlist.songs.map((song) => (
                            <div key={song._id} className="song-item">
                                <div className="song-item-thumbnail">
                                    <div className="album-placeholder-small">
                                        {song.title.charAt(0).toUpperCase()}
                                    </div>
                                </div>
                                <div className="song-item-info" onClick={() => handlePlaySong(song)}>
                                    <div className="song-item-title">{song.title}</div>
                                    <div className="song-item-artist">{song.artist}</div>
                                </div>
                                <div className="song-item-duration">
                                    {song.duration ? Math.floor(song.duration / 60) + ':' + (song.duration % 60).toString().padStart(2, '0') : '--:--'}
                                </div>
                                <div className="song-item-actions">
                                    <button
                                        className="fav-btn"
                                        onClick={(e) => { e.stopPropagation(); handleAddToFavorites(song._id || ''); }}
                                        aria-label="Add to favorites"
                                    >
                                        <Plus size={16} />
                                    </button>
                                    <button
                                        className="remove-btn"
                                        onClick={(e) => { e.stopPropagation(); handleRemoveSong(song._id || ''); }}
                                        aria-label="Remove from playlist"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaylistDetail;

const style = document.createElement('style');
style.textContent = `
    .playlist-detail-page { max-width: 1200px; margin: 0 auto; padding: 0 32px 32px; }
    .page-header { margin-bottom: 32px; }
    .back-icon { color: #94a3b8; cursor: pointer; margin-right: 16px; }
    .back-icon:hover { color: #f8fafc; }
    .header-content { display: flex; align-items: center; gap: 16px; }
    .playlist-header-main { display: flex; gap: 24px; align-items: center; }
    .playlist-thumbnail-large { width: 120px; height: 120px; border-radius: 20px; background: linear-gradient(135deg, #1a1a2e, #2a2a4e); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .album-placeholder-detail { width: 80px; height: 80px; border-radius: 16px; background: linear-gradient(135deg, #a855f7, #3b82f6); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 1.75rem; }
    .playlist-header-info { flex: 1; }
    .page-title { font-size: 2rem; font-weight: 800; color: #f8fafc; margin: 0 0 8px 0; }
    .page-subtitle { font-size: 1rem; color: #94a3b8; margin: 0 0 16px 0; }
    .playlist-stats { display: flex; gap: 16px; font-size: 0.9rem; color: #64748b; }
    .content-wrapper { display: flex; gap: 32px; }
    .add-song-form { flex: 0 0 380px; }
    .form-title { font-size: 1rem; font-weight: 700; color: #f8fafc; margin: 0 0 16px 0; }
    .add-song-form-inner { display: flex; flex-direction: column; gap: 12px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 16px; padding: 20px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr 1fr 80px 120px; gap: 12px; align-items: end; }
    .form-input { padding: 10px 14px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; color: #f8fafc; font-size: 0.9rem; outline: none; }
    .form-input:focus { border-color: #a855f7; }
    .btn-add-song { padding: 10px 16px; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: all 0.2s; }
    .btn-add-song:hover { transform: translateY(-1px); }
    .songs-section { flex: 1; }
    .section-title { font-size: 1.25rem; font-weight: 700; color: #f8fafc; margin: 0 0 20px 0; }
    .songs-list { display: flex; flex-direction: column; gap: 12px; }
    .song-item { display: flex; align-items: center; gap: 16px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 12px; padding: 12px 16px; cursor: pointer; transition: all 0.2s; }
    .song-item:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(168, 85, 247, 0.3); }
    .song-item-thumbnail { width: 48px; height: 48px; border-radius: 10px; background: linear-gradient(135deg, #1a1a2e, #2a2a4e); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .album-placeholder-small { width: 28px; height: 28px; border-radius: 8px; background: linear-gradient(135deg, #a855f7, #3b82f6); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 0.75rem; }
    .song-item-info { flex: 1; min-width: 0; }
    .song-item-title { font-size: 0.95rem; font-weight: 600; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 4px; }
    .song-item-artist { font-size: 0.85rem; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .song-item-duration { font-size: 0.85rem; color: #64748b; white-space: nowrap; }
    .song-item-actions { display: flex; gap: 8px; }
    .fav-btn { width: 32px; height: 32px; border-radius: 8px; border: none; background: rgba(255, 255, 255, 0.05); color: #94a3b8; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
    .fav-btn:hover { background: rgba(168, 85, 247, 0.1); color: #a855f7; }
    .remove-btn { width: 32px; height: 32px; border-radius: 8px; border: none; background: rgba(255, 255, 255, 0.05); color: #94a3b8; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
    .remove-btn:hover { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
    .loading { display: flex; justify-content: center; padding: 60px 20px; color: #94a3b8; }
    .error { display: flex; justify-content: center; padding: 60px 20px; color: #f87171; }
    .playlist-name-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .edit-playlist-btn { width: 36px; height: 36px; border-radius: 8px; border: none; background: rgba(255, 255, 255, 0.05); color: #94a3b8; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; flex-shrink: 0; }
    .edit-playlist-btn:hover { background: rgba(168, 85, 247, 0.15); color: #a855f7; }
    .edit-playlist-form { background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 16px; padding: 20px; margin-top: 16px; }
    .edit-name-input { width: 100%; padding: 14px 16px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; color: #f8fafc; font-size: 1.25rem; font-weight: 700; outline: none; font-family: inherit; margin-bottom: 12px; }
    .edit-name-input::placeholder { color: #94a3b8; }
    .edit-name-input:focus { border-color: #a855f7; background: rgba(255, 255, 255, 0.08); }
    .edit-desc-input { width: 100%; padding: 12px 16px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; color: #f8fafc; font-size: 1rem; outline: none; font-family: inherit; resize: vertical; margin-bottom: 16px; }
    .edit-desc-input:focus { border-color: #a855f7; background: rgba(255, 255, 255, 0.08); }
    .edit-actions { display: flex; gap: 12px; }
    .btn-save-playlist { padding: 10px 20px; border-radius: 10px; border: none; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; font-weight: 600; cursor: pointer; transition: all 0.2s; }
    .btn-save-playlist:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4); }
    .btn-cancel-edit { padding: 10px 20px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.1); background: transparent; color: #f8fafc; font-weight: 600; cursor: pointer; transition: all 0.2s; }
    .btn-cancel-edit:hover { background: rgba(255, 255, 255, 0.05); border-color: rgba(255, 255, 255, 0.3); }
`;
document.head.appendChild(style);