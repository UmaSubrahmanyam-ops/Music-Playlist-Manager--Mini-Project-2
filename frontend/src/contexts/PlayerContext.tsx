import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { Song } from '../types/index';

interface PlayerContextType {
    currentSong: Song | null;
    isPlaying: boolean;
    volume: number;
    isMuted: boolean;
    setCurrentSong: (song: Song | null) => void;
    togglePlay: () => void;
    setVolume: (vol: number) => void;
    toggleMute: () => void;
    playNext: (songs: Song[]) => void;
    playPrev: (songs: Song[]) => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
    const [currentSong, setCurrentSong] = useState<Song | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolumeState] = useState(0.8);
    const [isMuted, setIsMuted] = useState(false);

    const togglePlay = useCallback(() => {
        setIsPlaying((prev) => !prev);
    }, []);

    const setVolume = useCallback((vol: number) => {
        setVolumeState(vol);
    }, []);

    const toggleMute = useCallback(() => {
        setIsMuted((prev) => !prev);
    }, []);

    const playNext = useCallback((songs: Song[]) => {
        if (!currentSong || songs.length === 0) return;
        const currentIndex = songs.findIndex((s) => s._id === currentSong._id);
        const nextIndex = (currentIndex + 1) % songs.length;
        setCurrentSong(songs[nextIndex]);
        setIsPlaying(true);
    }, [currentSong]);

    const playPrev = useCallback((songs: Song[]) => {
        if (!currentSong || songs.length === 0) return;
        const currentIndex = songs.findIndex((s) => s._id === currentSong._id);
        const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
        setCurrentSong(songs[prevIndex]);
        setIsPlaying(true);
    }, [currentSong]);

    return (
        <PlayerContext.Provider value={{
            currentSong,
            isPlaying,
            volume,
            isMuted,
            setCurrentSong,
            togglePlay,
            setVolume,
            toggleMute,
            playNext,
            playPrev,
        }}>
            {children}
        </PlayerContext.Provider>
    );
};

export const usePlayer = () => {
    const context = useContext(PlayerContext);
    if (!context) {
        throw new Error('usePlayer must be used within a PlayerProvider');
    }
    return context;
};