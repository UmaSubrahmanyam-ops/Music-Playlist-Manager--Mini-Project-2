import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import type { Playlist, Song } from '../types/index';
import { Music, ListMusic as PlaylistIconLucide, TrendingUp } from 'lucide-react';

const Home = () => {
    const [playlists, setPlaylists] = useState<Playlist[]>([]);
    const [songs, setSongs] = useState<Song[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [plRes, songRes] = await Promise.all([
                    api.get<Playlist[]>('/playlists'),
                    api.get<Song[]>('/songs'),
                ]);
                setPlaylists(plRes.data);
                setSongs(songRes.data);
            } catch (err: any) {
                console.error('Failed to load home data:', err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const recentSongs = songs.slice(0, 6);

    return (
        <div className="home-page">
            <div className="page-header">
                <div className="header-content">
                    <h1 className="page-title">Welcome back</h1>
                    <p className="page-subtitle">Discover your favorite music</p>
                </div>
                <div className="header-stats">
                    <div className="stat-card">
                        <Music className="stat-icon" />
                        <div className="stat-info">
                            <div className="stat-value">{songs.length}</div>
                            <div className="stat-label">Total Songs</div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <PlaylistIconLucide className="stat-icon" />
                        <div className="stat-info">
                            <div className="stat-value">{playlists.length}</div>
                            <div className="stat-label">Playlists</div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <TrendingUp className="stat-icon" />
                        <div className="stat-info">
                            <div className="stat-value">{recentSongs.length}</div>
                            <div className="stat-label">Recent Tracks</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content-section">
                <div className="section-header">
                    <h2 className="section-title">Your Playlists</h2>
                    <Link to="/playlists/create" className="section-action">
                        Create Playlist <span>+</span>
                    </Link>
                </div>
                {loading ? (
                    <div className="loading">Loading playlists...</div>
                ) : playlists.length === 0 ? (
                    <div className="empty-state">
                        <p>No playlists yet. Create your first playlist!</p>
                        <Link to="/playlists/create" className="btn-primary">Create Playlist</Link>
                    </div>
                ) : (
                    <div className="playlists-grid">
                        {playlists.map((playlist) => (
                            <div key={playlist._id} className="playlist-card-large">
                                <div className="playlist-thumbnail-large">
                                    <div className="album-placeholder-large">
                                        {playlist.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="playlist-overlay-large">
                                        <Music size={24} color="#fff" />
                                    </div>
                                </div>
                                <div className="playlist-info-large">
                                    <h3 className="playlist-name">{playlist.name}</h3>
                                    {playlist.description && <p className="playlist-desc">{playlist.description}</p>}
                                    <div className="playlist-meta-large">{playlist.songs.length} songs</div>
                                </div>
                                <Link to={`/playlists/${playlist._id}`} className="playlist-link"></Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {recentSongs.length > 0 && (
                <div className="content-section">
                    <div className="section-header">
                        <h2 className="section-title">Recent Songs</h2>
                        <Link to="/songs" className="section-action">View All</Link>
                    </div>
                    <div className="songs-list">
                        {recentSongs.map((song) => (
                            <div key={song._id} className="song-row">
                                <div className="song-row-thumbnail">
                                    <div className="album-placeholder-small">
                                        {song.title.charAt(0).toUpperCase()}
                                    </div>
                                </div>
                                <div className="song-row-info">
                                    <div className="song-row-title">{song.title}</div>
                                    <div className="song-row-artist">{song.artist}</div>
                                </div>
                                <div className="song-row-duration">
                                    {song.duration ? Math.floor(song.duration / 60) + ':' + (song.duration % 60).toString().padStart(2, '0') : '--:--'}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;

const style = document.createElement('style');
style.textContent = `
    .home-page { max-width: 1200px; margin: 0 auto; padding: 0 32px 32px; }
    .page-header { margin-bottom: 32px; }
    .header-content { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
    .page-title { font-size: 2rem; font-weight: 800; color: #f8fafc; margin: 0; }
    .page-subtitle { font-size: 1rem; color: #94a3b8; margin: 0; }
    .header-stats { display: flex; gap: 16px; }
    .stat-card { flex: 1; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 16px; padding: 20px; display: flex; align-items: center; gap: 16px; }
    .stat-icon { width: 40px; height: 40px; color: #a855f7; background: rgba(168, 85, 247, 0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .stat-info { display: flex; flex-direction: column; }
    .stat-value { font-size: 1.5rem; font-weight: 700; color: #f8fafc; }
    .stat-label { font-size: 0.85rem; color: #94a3b8; }
    .content-section { margin-bottom: 32px; }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    .section-title { font-size: 1.25rem; font-weight: 700; color: #f8fafc; margin: 0; }
    .section-action { text-decoration: none; color: #a855f7; font-weight: 500; font-size: 0.9rem; transition: color 0.2s; }
    .section-action:hover { color: #c084fc; }
    .playlists-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
    .playlist-card-large { background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 20px; overflow: hidden; transition: all 0.3s; position: relative; }
    .playlist-card-large:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(168, 85, 247, 0.3); transform: translateY(-4px); }
    .playlist-thumbnail-large { position: relative; width: 100%; height: 200px; background: linear-gradient(135deg, #1a1a2e, #2a2a4e); display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .album-placeholder-large { width: 90px; height: 90px; border-radius: 24px; background: linear-gradient(135deg, #a855f7, #3b82f6); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 2rem; }
    .playlist-overlay-large { position: absolute; inset: 0; border-radius: 24px; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s; }
    .playlist-card-large:hover .playlist-overlay-large { opacity: 1; }
    .playlist-info-large { padding: 20px; }
    .playlist-name { font-size: 1.1rem; font-weight: 700; color: #f8fafc; margin: 0 0 8px 0; }
    .playlist-desc { font-size: 0.9rem; color: #94a3b8; margin: 0 0 12px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .playlist-meta-large { font-size: 0.85rem; color: #64748b; font-weight: 500; }
    .playlist-link { position: absolute; inset: 0; }
    .songs-list { display: flex; flex-direction: column; gap: 12px; }
    .song-row { display: flex; align-items: center; gap: 16px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 12px; padding: 12px 16px; cursor: pointer; transition: all 0.2s; }
    .song-row:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(168, 85, 247, 0.3); }
    .song-row-thumbnail { width: 48px; height: 48px; border-radius: 10px; background: linear-gradient(135deg, #1a1a2e, #2a2a4e); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .album-placeholder-small { width: 28px; height: 28px; border-radius: 8px; background: linear-gradient(135deg, #a855f7, #3b82f6); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 0.75rem; }
    .song-row-info { flex: 1; min-width: 0; }
    .song-row-title { font-size: 0.95rem; font-weight: 600; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 4px; }
    .song-row-artist { font-size: 0.85rem; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .song-row-duration { font-size: 0.85rem; color: #64748b; white-space: nowrap; }
    .loading, .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; color: #94a3b8; }
    .empty-state p { margin-bottom: 16px; font-size: 1rem; color: #cbd5e1; }
    .btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 0.95rem; transition: all 0.2s; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4); }
    .playlists-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
    .playlist-card-large { background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 20px; overflow: hidden; transition: all 0.3s; position: relative; }
    .playlist-card-large:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(168, 85, 247, 0.3); transform: translateY(-4px); }
    .playlist-thumbnail-large { position: relative; width: 100%; height: 200px; background: linear-gradient(135deg, #1a1a2e, #2a2a4e); display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .album-placeholder-large { width: 90px; height: 90px; border-radius: 24px; background: linear-gradient(135deg, #a855f7, #3b82f6); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 2rem; }
    .playlist-overlay-large { position: absolute; inset: 0; border-radius: 24px; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s; }
    .playlist-card-large:hover .playlist-overlay-large { opacity: 1; }
    .playlist-info-large { padding: 20px; }
    .playlist-name { font-size: 1.1rem; font-weight: 700; color: #f8fafc; margin: 0 0 8px 0; }
    .playlist-desc { font-size: 0.9rem; color: #94a3b8; margin: 0 0 12px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .playlist-meta-large { font-size: 0.85rem; color: #64748b; font-weight: 500; }
    .playlist-link { position: absolute; inset: 0; }
    .songs-list { display: flex; flex-direction: column; gap: 12px; }
    .song-row { display: flex; align-items: center; gap: 16px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 12px; padding: 12px 16px; cursor: pointer; transition: all 0.2s; }
    .song-row:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(168, 85, 247, 0.3); }
    .song-row-thumbnail { width: 48px; height: 48px; border-radius: 10px; background: linear-gradient(135deg, #1a1a2e, #2a2a4e); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .album-placeholder-small { width: 28px; height: 28px; border-radius: 8px; background: linear-gradient(135deg, #a855f7, #3b82f6); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 0.75rem; }
    .song-row-info { flex: 1; min-width: 0; }
    .song-row-title { font-size: 0.95rem; font-weight: 600; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 4px; }
    .song-row-artist { font-size: 0.85rem; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .song-row-duration { font-size: 0.85rem; color: #64748b; white-space: nowrap; }
    .loading, .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; color: #94a3b8; }
    .empty-state p { margin-bottom: 16px; font-size: 1rem; color: #cbd5e1; }
    .btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: linear-gradient(135deg, #a855f7, #3b82f6); color: #fff; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 0.95rem; transition: all 0.2s; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4); }
`;
document.head.appendChild(style);