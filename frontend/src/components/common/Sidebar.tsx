import { Link, useLocation, NavLink } from 'react-router-dom';
import { Home, Music, ListMusic as PlaylistIconLucide, Heart, User as UserIcon, Settings } from 'lucide-react';

interface SidebarItem {
    icon: React.ElementType;
    label: string;
    path: string;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Music, label: 'All Songs', path: '/songs' },
    { icon: PlaylistIconLucide, label: 'My Playlists', path: '/playlists' },
    { icon: Heart, label: 'Favorites', path: '/favorites' },
    { icon: UserIcon, label: 'Profile', path: '/profile' },
];

const Sidebar = () => {
    const location = useLocation();

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-mini">
                    <span className="logo-text">MF</span>
                </div>
            </div>
            <nav className="sidebar-nav">
                {SIDEBAR_ITEMS.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive: navActive }) => `sidebar-item ${navActive ? 'sidebar-item-active' : ''}`}
                            end={item.path === '/'}
                        >
                            <item.icon className="sidebar-icon" />
                            <span className="sidebar-label">{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>
            <div className="sidebar-footer">
                <Link to="/settings" className="sidebar-item">
                    <Settings className="sidebar-icon" />
                    <span className="sidebar-label">Settings</span>
                </Link>
            </div>
        </aside>
    );
};

export default Sidebar;

const style = document.createElement('style');
style.textContent = `
    .sidebar {
        position: fixed;
        top: 70px;
        left: 0;
        width: 260px;
        height: calc(100vh - 70px);
        background: linear-gradient(180deg, #0f0f14 0%, #161622 100%);
        border-right: 1px solid rgba(255, 255, 255, 0.06);
        z-index: 90;
        display: flex;
        flex-direction: column;
        transition: transform 0.3s ease;
    }
    .sidebar-header {
        padding: 24px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .logo-mini {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: linear-gradient(135deg, #a855f7, #3b82f6);
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .logo-text {
        color: #fff;
        font-weight: 800;
        font-size: 1.25rem;
    }
    .sidebar-nav {
        padding: 24px;
        flex: 1;
        overflow-y: auto;
    }
    .sidebar-item {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 12px 16px;
        border-radius: 12px;
        text-decoration: none;
        color: #94a3b8;
        transition: all 0.2s;
        border: none;
        background: transparent;
        cursor: pointer;
        font-size: 14px;
        font-weight: 500;
        width: 100%;
    }
    .sidebar-item:hover {
        background: rgba(255, 255, 255, 0.05);
        color: #f8fafc;
    }
    .sidebar-item-active {
        background: rgba(168, 85, 247, 0.15);
        color: #a855f7;
        box-shadow: 0 0 0 1px rgba(168, 85, 247, 0.2);
    }
    .sidebar-icon {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
    }
    .sidebar-label {
        flex: 1;
    }
    .sidebar-footer {
        padding: 20px 24px;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
    }
`;
document.head.appendChild(style);