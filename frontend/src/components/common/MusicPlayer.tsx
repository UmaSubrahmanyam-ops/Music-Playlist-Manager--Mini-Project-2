import { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';
import { usePlayer } from '../../contexts/PlayerContext';
import type { Song } from '../../types/index';

const MusicPlayer = () => {
    const { currentSong, isPlaying, setCurrentSong, togglePlay, setVolume, volume, isMuted, toggleMute, playNext, playPrev } = usePlayer();
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleExpand = () => setIsExpanded(!isExpanded);

    if (!currentSong) return null;

    return (
        <div className={`music-player ${isExpanded ? 'expanded' : ''}`}>
            <div className="player-mini" onClick={toggleExpand}>
                <div className="player-thumbnail">
                    <div className="album-placeholder-mini">
                        {currentSong.title.charAt(0).toUpperCase()}
                    </div>
                </div>
                <div className="player-info">
                    <div className="player-title">{currentSong.title}</div>
                    <div className="player-artist">{currentSong.artist}</div>
                </div>
                <div className="player-controls-mini">
                    <button className="control-btn" onClick={togglePlay}>
                        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    </button>
                    <button className="control-btn" onClick={toggleExpand}>
                        <Maximize size={16} />
                    </button>
                </div>
            </div>

            {isExpanded && (
                <div className="player-expanded">
                    <div className="player-header">
                        <button className="control-btn" onClick={toggleExpand}>
                            <Minimize size={16} />
                        </button>
                    </div>
                    <div className="player-expanded-content">
                        <div className="player-thumbnail-large">
                            <div className="album-placeholder-large">
                                {currentSong.title.charAt(0).toUpperCase()}
                            </div>
                        </div>
                        <div className="player-song-info">
                            <div className="player-title-large">{currentSong.title}</div>
                            <div className="player-artist-large">{currentSong.artist}</div>
                            {currentSong.album && <div className="player-album-large">{currentSong.album}</div>}
                        </div>
                    </div>
                    <div className="player-progress">
                        <input type="range" className="progress-slider" min="0" max="100" value="0" />
                    </div>
                    <div className="player-controls-full">
                        <button className="control-btn control-btn-large" onClick={playPrev}>
                            <SkipBack size={20} />
                        </button>
                        <button className="control-btn control-btn-play-pause" onClick={togglePlay}>
                            {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                        </button>
                        <button className="control-btn control-btn-large" onClick={playNext}>
                            <SkipForward size={20} />
                        </button>
                    </div>
                    <div className="player-volume">
                        <button className="control-btn" onClick={toggleMute}>
                            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                        </button>
                        <input type="range" className="volume-slider" min="0" max="1" step="0.1" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default MusicPlayer;

const style = document.createElement('style');
style.textContent = `
    .music-player {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        height: 90px;
        background: linear-gradient(180deg, rgba(15, 15, 20, 0.95) 0%, rgba(15, 15, 20, 0.98) 100%);
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(20px);
        z-index: 200;
        display: flex;
        align-items: center;
        transition: height 0.3s;
    }
    .music-player.expanded {
        height: 400px;
    }
    .player-mini {
        width: 100%;
        height: 100%;
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
    }
    .player-thumbnail {
        width: 56px;
        height: 56px;
        border-radius: 10px;
        background: linear-gradient(135deg, #1a1a2e, #2a2a4e);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }
    .album-placeholder-mini {
        width: 28px;
        height: 28px;
        border-radius: 6px;
        background: linear-gradient(135deg, #a855f7, #3b82f6);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-weight: 700;
        font-size: 0.75rem;
    }
    .player-info {
        flex: 1;
        margin: 0 20px;
        min-width: 0;
    }
    .player-title {
        font-size: 0.95rem;
        font-weight: 600;
        color: #f8fafc;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .player-artist {
        font-size: 0.8rem;
        color: #94a3b8;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .player-controls-mini {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    .control-btn {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        border: none;
        background: rgba(255, 255, 255, 0.05);
        color: #f8fafc;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
    }
    .control-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #a855f7;
    }
    .control-btn-play-pause {
        width: 44px;
        height: 44px;
        background: linear-gradient(135deg, #a855f7, #3b82f6);
        border-radius: 50%;
        box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4);
    }
    .control-btn-play-pause:hover {
        transform: translateY(-1px);
    }
    .player-expanded {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: #0f0f14;
        display: flex;
        flex-direction: column;
        padding: 24px;
    }
    .player-header {
        display: flex;
        justify-content: flex-end;
        margin-bottom: 24px;
    }
    .player-expanded-content {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 32px;
    }
    .player-thumbnail-large {
        width: 200px;
        height: 200px;
        border-radius: 24px;
        background: linear-gradient(135deg, #1a1a2e, #2a2a4e);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    }
    .album-placeholder-large {
        width: 120px;
        height: 120px;
        border-radius: 24px;
        background: linear-gradient(135deg, #a855f7, #3b82f6);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-weight: 800;
        font-size: 2.5rem;
    }
    .player-song-info {
        text-align: left;
    }
    .player-title-large {
        font-size: 2rem;
        font-weight: 800;
        color: #f8fafc;
        margin-bottom: 8px;
    }
    .player-artist-large {
        font-size: 1.1rem;
        color: #94a3b8;
        margin-bottom: 4px;
    }
    .player-album-large {
        font-size: 0.9rem;
        color: #64748b;
    }
    .player-progress {
        margin: 32px 0;
    }
    .progress-slider {
        width: 100%;
        height: 6px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.1);
        outline: none;
        appearance: none;
    }
    .progress-slider::-webkit-slider-thumb {
        appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #a855f7;
        cursor: pointer;
    }
    .player-controls-full {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 24px;
        margin-bottom: 24px;
    }
    .control-btn-large {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.05);
        color: #f8fafc;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
    }
    .control-btn-large:hover {
        background: rgba(255, 255, 255, 0.1);
    }
    .player-volume {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 24px;
    }
    .volume-slider {
        width: 120px;
        height: 6px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.1);
        outline: none;
        appearance: none;
    }
    .volume-slider::-webkit-slider-thumb {
        appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #a855f7;
        cursor: pointer;
    }
`;
document.head.appendChild(style);