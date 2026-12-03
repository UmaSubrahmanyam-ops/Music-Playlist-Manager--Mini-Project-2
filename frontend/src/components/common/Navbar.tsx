import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Play, User, LogOut, Music } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { usePlayer } from '../../contexts/PlayerContext';

const Navbar = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const { currentSong, togglePlay, isPlaying } = usePlayer();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <div className="navbar-brand">
                    <Link to="/">
                        <div className="logo">
                            <Music className="logo-icon" />
                            <span className="logo-text">MusicFlow</span>
                        </div>
                    </Link>
                </div>

                <div className="navbar-search">
                    <Search className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search songs, artists, playlists..."
                        className="search-input"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="navbar-actions">
                    {user ? (
                        <>
                            <button className="nav-icon-btn" onClick={logout} title="Logout">
                                <LogOut size={20} />
                            </button>
                            {currentSong && (
                                <button className="nav-icon-btn" onClick={togglePlay} title="Play/Pause">
                                    {isPlaying ? <PauseIcon /> : <PlayIcon />}
                                </button>
                            )}
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-btn">Login</Link>
                            <Link to="/signup" className="nav-btn nav-btn-primary">Signup</Link>
                        </>
                    )}
                    <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

const PauseIcon = () => <Play size={18} style={{ transform: 'scaleY(0.5)' }} />;
const PlayIcon = () => <Play size={18} />;

const style = document.createElement('style');
style.textContent = `
    .navbar {
        background: rgba(15, 15, 20, 0.8);
        backdrop-filter: blur(12px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        position: sticky;
        top: 0;
        z-index: 100;
        height: 70px;
    }
    .navbar-content {
        max-width: 1400px;
        margin: 0 auto;
        padding: 0 24px;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    .navbar-brand {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    .logo {
        display: flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
    }
    .logo-icon {
        color: #a855f7;
        width: 28px;
        height: 28px;
    }
    .logo-text {
        font-size: 1.5rem;
        font-weight: 800;
        background: linear-gradient(135deg, #a855f7, #3b82f6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        letter-spacing: -0.5px;
    }
    .navbar-search {
        flex: 1;
        max-width: 400px;
        margin: 0 40px;
        position: relative;
    }
    .search-icon {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #94a3b8;
        width: 18px;
        height: 18px;
    }
    .search-input {
        width: 100%;
        padding: 10px 12px 10px 40px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        color: #f8fafc;
        font-size: 14px;
        outline: none;
        transition: all 0.2s;
    }
    .search-input::placeholder {
        color: #64748b;
    }
    .search-input:focus {
        border-color: #a855f7;
        background: rgba(255, 255, 255, 0.08);
    }
    .navbar-actions {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    .nav-btn {
        padding: 8px 16px;
        border-radius: 8px;
        text-decoration: none;
        font-size: 14px;
        font-weight: 500;
        color: #f8fafc;
        transition: all 0.2s;
        background: transparent;
        border: none;
        cursor: pointer;
    }
    .nav-btn:hover {
        background: rgba(255, 255, 255, 0.05);
    }
    .nav-btn-primary {
        background: linear-gradient(135deg, #a855f7, #3b82f6);
    }
    .nav-btn-primary:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(168, 85, 247, 0.4);
    }
    .nav-icon-btn {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        border: none;
        background: rgba(255, 255, 255, 0.05);
        color: #f8fafc;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
    }
    .nav-icon-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #a855f7;
    }
    .menu-btn {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        border: none;
        background: transparent;
        color: #f8fafc;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .menu-btn:hover {
        background: rgba(255, 255, 255, 0.05);
    }
`;
document.head.appendChild(style);