import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PlayerProvider } from './contexts/PlayerContext';
import MainLayout from './components/layout/MainLayout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import AllSongs from './pages/AllSongs';
import AddSong from './pages/AddSong';
import EditSong from './pages/EditSong';
import MyPlaylists from './pages/MyPlaylists';
import CreatePlaylist from './pages/CreatePlaylist';
import PlaylistDetail from './pages/PlaylistDetail';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import ProtectedRoute from './components/common/ProtectedRoute';

const LoginPage = () => <div style={{ minHeight: 'calc(100vh - 160px)' }}><Login /></div>;
const SignupPage = () => <div style={{ minHeight: 'calc(100vh - 160px)' }}><Signup /></div>;

const App = () => {
    return (
        <AuthProvider>
            <PlayerProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/signup" element={<SignupPage />} />
                        <Route
                            element={
                                <ProtectedRoute>
                                    <MainLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route path="/" element={<Home />} />
                            <Route path="songs" element={<AllSongs />} />
                            <Route path="songs/add" element={<AddSong />} />
                            <Route path="songs/:id/edit" element={<EditSong />} />
                            <Route path="playlists" element={<MyPlaylists />} />
                            <Route path="playlists/create" element={<CreatePlaylist />} />
                            <Route path="playlists/:id" element={<PlaylistDetail />} />
                            <Route path="favorites" element={<Favorites />} />
                            <Route path="profile" element={<Profile />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </PlayerProvider>
        </AuthProvider>
    );
};

export default App;