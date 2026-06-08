import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:8000';

let socket;

export const initSocket = (userId) => {
    if (socket) return socket;

    socket = io(SOCKET_URL);

    socket.on('connect', () => {
        console.log('%c[Socket] Connected to server', 'color: green; font-weight: bold');
        console.log('Socket ID:', socket.id);

        if (userId) {
            socket.emit('register', userId);
            console.log(`[Socket] Registered user: ${userId}`);
        }
    });

    socket.on('disconnect', () => {
        console.log('%c[Socket] Disconnected from server', 'color: red; font-weight: bold');
    });

    socket.on('connect_error', (error) => {
        console.error('[Socket] Connection error:', error);
    });

    return socket;
};

export const getSocket = () => {
    if (!socket) {

        const userStr = localStorage.getItem('user');
        const user = userStr ? JSON.parse(userStr) : null;
        if (user?._id) {
            return initSocket(user._id);
        }
    }
    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
        console.log('[Socket] Manually disconnected');
    }
};
