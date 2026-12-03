import { useState, useEffect } from 'react';
import api from '../services/api';
import type { Song } from '../types/index';
import SongCard from '../components/common/SongCard';
import { Heart, Music } from 'lucide-react';

const Favorites = () => {
    const [favorites, setFavorites] = useState<Song[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get<Song[]>('/auth/favorites')
            .then((res) => {
                setFavorites(res.data);
                setLoading(false);
            })
            .catch((err: any) => {
                console.error('Failed to load favorites:', err.response?.data?.message || err.message);
                setLoading(false);
            });
    }, []);

    return (
        <div className="favorites-page">
            <div className="page-header">
                <div className="header-content">
                    <h1 className="page-title">Favorites</h1>
                    <p className="page-subtitle">{favorites.length} favorite songs</p>
                </div>
            </div>

            {loading ? (
                <div className="loading">Loading favorites...</div>
            ) : favorites.length === 0 ? (
                <div className="empty-state">
                    <Heart size={64} className="empty-icon" />
                    <p>No favorite songs yet</p>
                    <p className="empty-hint">Start adding songs to your favorites!</p>
                </div>
            ) : (
                <div className="songs-grid">
                    {favorites.map((song) => (
                        <SongCard key={song._id} song={song} showActions />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favorites;

const style = document.createElement('style');
style.textContent = `
    .favorites-page { max-width: 1200px; margin: 0 auto; padding: 0 32px 32px; }
    .page-header { margin-bottom: 32px; }
    .header-content { display: flex; flex-direction: column; gap: 8px; }
    .page-title { font-size: 2rem; font-weight: 800; color: #f8fafc; margin: 0; }
    .page-subtitle { font-size: 1rem; color: #94a3b8; margin: 0; }
    .songs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
    .loading { display: flex; justify-content: center; padding: 60px 20px; color: #94a3b8; }
    .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; color: #94a3b8; text-align: center; }
    .empty-icon { color: #64748b; margin-bottom: 16px; }
    .empty-hint { font-size: 0.9rem; color: #94a3b8; margin-top: 8px; }
`;
document.head.appendChild(style);