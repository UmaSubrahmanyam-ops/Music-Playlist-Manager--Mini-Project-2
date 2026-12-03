import { Playlist } from '../../types';
import { Play, Music } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PlaylistCardProps {
    playlist: Playlist;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({ playlist }) => {
    const songCount = playlist.songs.length;
    const firstSong = playlist.songs[0];

    return (
        <Link to={`/playlists/${playlist._id}`} className="playlist-card">
            <div className="playlist-thumbnail">
                <div className="album-placeholder">
                    {playlist.name.charAt(0).toUpperCase()}
                </div>
                <div className="playlist-overlay">
                    <Play size={24} color="#fff" />
                </div>
                <div className="song-count">{songCount} songs</div>
            </div>
            <div className="playlist-info">
                <div className="playlist-name">{playlist.name}</div>
                {playlist.description && (
                    <div className="playlist-desc">{playlist.description}</div>
                )}
                <div className="playlist-meta">
                    <Music size={14} className="playlist-icon" />
                    <span>{songCount} {songCount === 1 ? 'song' : 'songs'}</span>
                </div>
            </div>
        </Link>
    );
};

export default PlaylistCard;

const style = document.createElement('style');
style.textContent = `
    .playlist-card {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 20px;
        padding: 20px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        cursor: pointer;
        transition: all 0.3s;
        text-decoration: none;
        color: inherit;
    }
    .playlist-card:hover {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(168, 85, 247, 0.3);
        transform: translateY(-4px);
    }
    .playlist-thumbnail {
        position: relative;
        width: 100%;
        height: 200px;
        border-radius: 16px;
        background: linear-gradient(135deg, #1a1a2e, #2a2a4e);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }
    .album-placeholder {
        width: 80px;
        height: 80px;
        border-radius: 20px;
        background: linear-gradient(135deg, #a855f7, #3b82f6);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-weight: 800;
        font-size: 1.5rem;
        z-index: 2;
    }
    .playlist-overlay {
        position: absolute;
        inset: 0;
        border-radius: 16px;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s;
        z-index: 3;
    }
    .playlist-card:hover .playlist-overlay {
        opacity: 1;
    }
    .song-count {
        position: absolute;
        bottom: 12px;
        right: 12px;
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
        padding: 4px 10px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
        z-index: 4;
    }
    .playlist-info {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }
    .playlist-name {
        font-size: 1.1rem;
        font-weight: 700;
        color: #f8fafc;
    }
    .playlist-desc {
        font-size: 0.9rem;
        color: #94a3b8;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .playlist-meta {
        display: flex;
        align-items: center;
        gap: 6px;
        color: #64748b;
        font-size: 0.85rem;
        font-weight: 500;
        margin-top: 4px;
    }
    .playlist-icon {
        color: #a855f7;
    }
`;
document.head.appendChild(style);