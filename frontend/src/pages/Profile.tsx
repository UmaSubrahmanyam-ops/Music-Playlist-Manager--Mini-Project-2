import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import type { User } from '../types/index';
import { User as UserIcon, LogOut, Music, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
    const { user, logout } = useAuth();
    const [profile, setProfile] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get<User>('/auth/me')
            .then((res) => {
                setProfile(res.data);
                setLoading(false);
            })
            .catch((err: any) => {
                console.error('Failed to load profile:', err.response?.data?.message || err.message);
                setLoading(false);
            });
    }, []);

    return (
        <div className="profile-page">
            <div className="page-header">
                <h1 className="page-title">Profile</h1>
            </div>

            {loading ? (
                <div className="loading">Loading profile...</div>
            ) : user && (
                <div className="profile-card">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            <UserIcon size={48} className="avatar-icon" />
                        </div>
                        <div className="profile-info">
                            <h2 className="profile-name">{user.name}</h2>
                            <p className="profile-email">{user.email}</p>
                            <p className="profile-member">Member since {new Date().toLocaleDateString()}</p>
                        </div>
                        <button className="btn-logout" onClick={logout}>
                            <LogOut size={18} /> Logout
                        </button>
                    </div>

                    <div className="profile-stats">
                        <div className="stat-item">
                            <div className="stat-value">{profile?.favorites?.length || 0}</div>
                            <div className="stat-label">Favorite Songs</div>
                        </div>
                    </div>

                    <div className="profile-actions">
                        <Link to="/favorites" className="action-link">
                            <Heart size={18} /> View Favorites
                        </Link>
                        <Link to="/playlists" className="action-link">
                            <Music size={18} /> My Playlists
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;

const style = document.createElement('style');
style.textContent = `
    .profile-page { max-width: 600px; margin: 0 auto; padding: 0 32px 32px; }
    .page-header { margin-bottom: 32px; }
    .page-title { font-size: 2rem; font-weight: 800; color: #f8fafc; margin: 0; }
    .profile-card { background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 24px; padding: 32px; }
    .profile-header { display: flex; align-items: center; gap: 24px; margin-bottom: 32px; }
    .profile-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #a855f7, #3b82f6); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .avatar-icon { color: #fff; }
    .profile-info { flex: 1; }
    .profile-name { font-size: 1.5rem; font-weight: 700; color: #f8fafc; margin: 0 0 8px 0; }
    .profile-email { font-size: 1rem; color: #94a3b8; margin: 0 0 4px 0; }
    .profile-member { font-size: 0.85rem; color: #64748b; margin: 0; }
    .btn-logout { display: flex; align-items: center; gap: 8px; padding: 10px 16px; background: transparent; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 10px; color: #f8fafc; font-size: 0.9rem; cursor: pointer; transition: all 0.2s; }
    .btn-logout:hover { border-color: rgba(255, 255, 255, 0.3); background: rgba(255, 255, 255, 0.05); }
    .profile-stats { display: flex; gap: 24px; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
    .stat-item { display: flex; flex-direction: column; gap: 6px; }
    .stat-value { font-size: 1.5rem; font-weight: 700; color: #f8fafc; }
    .stat-label { font-size: 0.85rem; color: #94a3b8; }
    .profile-actions { display: flex; flex-direction: column; gap: 12px; }
    .action-link { display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 12px; color: #f8fafc; text-decoration: none; font-size: 0.95rem; font-weight: 500; transition: all 0.2s; }
    .action-link:hover { background: rgba(255, 255, 255, 0.07); border-color: rgba(168, 85, 247, 0.3); color: #a855f7; }
    .loading { display: flex; justify-content: center; padding: 60px 20px; color: #94a3b8; }
`;
document.head.appendChild(style);