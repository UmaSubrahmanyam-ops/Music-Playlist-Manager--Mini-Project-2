import { Outlet } from 'react-router-dom';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import MusicPlayer from '../common/MusicPlayer';

const MainLayout = () => {
    return (
        <div className="main-layout">
            <Navbar />
            <div className="layout-body">
                <Sidebar />
                <main className="main-content">
                    <Outlet />
                </main>
            </div>
            <MusicPlayer />
        </div>
    );
};

export default MainLayout;

const style = document.createElement('style');
style.textContent = `
    .main-layout {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background: #0a0a0f;
    }
    .layout-body {
        display: flex;
        flex: 1;
        padding-top: 70px;
    }
    .main-content {
        flex: 1;
        padding: 32px;
        overflow-y: auto;
        background: #0a0a0f;
    }
`;
document.head.appendChild(style);