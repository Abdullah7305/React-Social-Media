import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

const getAuthHeaders = () => {
    const tokenStr = localStorage.getItem('token');
    const token = tokenStr ? JSON.parse(tokenStr) : null;
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
    };
};

export const checkNotifications = async (userId) => {
    try {
        const response = await axios.get(`${BASE_URL}/notification/${userId}`, {
            headers: getAuthHeaders()
        });
        return response.data; // { message: true/false }
    } catch (error) {
        console.error("Error checking notifications:", error);
        return { message: false };
    }
};

export const getDetailedNotifications = async (userId) => {
    try {
        const response = await axios.get(`${BASE_URL}/notification/details/${userId}`, {
            headers: getAuthHeaders()
        });
        return response.data; // { message: true, notification: [...] }
    } catch (error) {
        console.error("Error fetching detailed notifications:", error);
        return { message: 'Failed' };
    }
};

export const deleteNotification = async (notificationId) => {
    try {
        const response = await axios.delete(`${BASE_URL}/notification/delete`, {
            headers: getAuthHeaders(),
            data: { notificationId }
        });
        return response.data;
    } catch (error) {
        console.error("Error deleting notification:", error);
        return { message: 'Failed' };
    }
};

export const acceptFollowRequest = async (sender, receiver) => {
    try {
        const response = await axios.put(`${BASE_URL}/request/accept`, 
            { sender, receiver },
            { headers: getAuthHeaders() }
        );
        return response.data;
    } catch (error) {
        console.error("Error accepting follow request:", error);
        return { message: 'Failed' };
    }
};

export const rejectFollowRequest = async (sender, receiver) => {
    try {
        const response = await axios.put(`${BASE_URL}/request/reject`, 
            { sender, receiver },
            { headers: getAuthHeaders() }
        );
        return response.data;
    } catch (error) {
        console.error("Error rejecting follow request:", error);
        return { message: 'Failed' };
    }
};
