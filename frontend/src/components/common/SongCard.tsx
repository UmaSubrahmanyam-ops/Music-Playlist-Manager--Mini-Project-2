import type { Song } from '../../types/index';
import { Play, MoreHorizontal, Heart } from 'lucide-react';
import { usePlayer } from '../../contexts/PlayerContext';
import { useAuth } from '../../contexts/AuthContext';

interface SongCardProps {
    song: Song;
    onAddToFavorites?: (songId: string) => void;
    showActions?: boolean;
}

const SongCard: React.FC<SongCardProps> = ({ song, onAddToFavorites, showActions = true }) => {
    const { currentSong, isPlaying, setCurrentSong, togglePlay } = usePlayer();
    const { addToFavorites } = useAuth();

    const isCurrent = currentSong?._id === song._id;

    const handlePlay = () => {
        setCurrentSong(song);
        togglePlay();
    };

    const handleFavorite = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onAddToFavorites) {
            onAddToFavorites(song._id || '');
        } else if (song._id) {
            addToFavorites(song._id);
        }
    };

    return (
        <div className="song-card" onClick={handlePlay}>
            <div className="song-thumbnail">
                <div className="album-placeholder">
                    {song.title.charAt(0).toUpperCase()}
                </div>
                {isCurrent && (
                    <div className="play-overlay">
                        <Play size={24} color="#fff" />
                    </div>
                )}
                {isPlaying && isCurrent && (
                    <div className="playing-pulse" />
                )}
            </div>
            <div className="song-info">
                <div className="song-title">{song.title}</div>
                <div className="song-artist">{song.artist}</div>
                {song.album && <div className="song-album">{song.album}</div>}
            </div>
            {showActions && (
                <div className="song-actions">
                    <button
                        className={`fav-btn ${isCurrent ? 'active' : ''}`}
                        onClick={handleFavorite}
                        aria-label="Add to favorites"
                    >
                        <Heart size={18} />
                    </button>
                    <button className="more-btn" aria-label="More options">
                        <MoreHorizontal size={16} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default SongCard;

const style = document.createElement('style');
style.textContent = `
    .song-card {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 16px;
        padding: 16px;
        display: flex;
        align-items: center;
        gap: 16px;
        cursor: pointer;
        transition: all 0.2s;
        position: relative;
        overflow: hidden;
    }
    .song-card:hover {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(168, 85, 247, 0.3);
        transform: translateY(-2px);
    }
    .song-thumbnail {
        width: 60px;
        height: 60px;
        border-radius: 12px;
        background: linear-gradient(135deg, #1a1a2e, #2a2a4e);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        position: relative;
    }
    .album-placeholder {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        background: linear-gradient(135deg, #a855f7, #3b82f6);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-weight: 700;
        font-size: 0.875rem;
    }
    .play-overlay {
        position: absolute;
        inset: 0;
        border-radius: 12px;
        background: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.2s;
    }
    .song-card:hover .play-overlay {
        opacity: 1;
    }
    .playing-pulse {
        position: absolute;
        inset: -4px;
        border-radius: 16px;
        background: linear-gradient(135deg, #a855f7, #3b82f6);
        opacity: 0.6;
        animation: pulse 2s infinite;
        z-index: -1;
    }
    @keyframes pulse {
        0%, 100% { transform: scale(1); opacity: 0.6; }
        50% { transform: scale(1.1); opacity: 0.4; }
    }
    .song-info {
        flex: 1;
        min-width: 0;
    }
    .song-title {
        font-size: 0.95rem;
        font-weight: 600;
        color: #f8fafc;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-bottom: 4px;
    }
    .song-artist {
        font-size: 0.85rem;
        color: #94a3b8;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-bottom: 2px;
    }
    .song-album {
        font-size: 0.75rem;
        color: #64748b;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .song-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        opacity: 0;
        transition: opacity 0.2s;
    }
    .song-card:hover .song-actions {
        opacity: 1;
    }
    .fav-btn {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        border: none;
        background: rgba(255, 255, 255, 0.05);
        color: #94a3b8;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
    }
    .fav-btn:hover {
        background: rgba(239, 68, 68, 0.1);
        color: #ef4444;
    }
    .fav-btn.active {
        background: rgba(239, 68, 68, 0.15);
        color: #ef4444;
    }
    .more-btn {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        border: none;
        background: rgba(255, 255, 255, 0.05);
        color: #94a3b8;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
    }
    .more-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #f8fafc;
    }
`;
document.head.appendChild(style);