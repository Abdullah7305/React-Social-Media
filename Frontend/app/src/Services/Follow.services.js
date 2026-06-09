import axios from 'axios';

export const sendFollowRequest = async (userId, currentUserId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.post(
            `http://localhost:8000/request/follow/${userId}`,
            { userId: currentUserId },
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        } else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        } else {
            console.log("Error is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const getFollowData = async (userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.get(
            `http://localhost:8000/request/follow/${userId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        } else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        } else {
            console.log("Error is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};