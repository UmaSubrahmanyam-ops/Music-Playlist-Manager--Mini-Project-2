export interface User {
    _id: string;
    name: string;
    email: string;
    favorites: string[];
}

export interface Song {
    _id?: string;
    title: string;
    artist: string;
    album?: string;
    duration?: number;
    url?: string;
    owner?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface Playlist {
    _id?: string;
    name: string;
    description?: string;
    user?: string;
    songs: Song[];
    createdAt?: string;
    updatedAt?: string;
}

export interface AuthResponse {
    _id: string;
    name: string;
    email: string;
    token: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface SignupCredentials {
    name: string;
    email: string;
    password: string;
}