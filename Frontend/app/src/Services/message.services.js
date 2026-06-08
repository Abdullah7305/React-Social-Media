import axios from "axios";

export const loadUserChatList = async (userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.get(
            `http://localhost:8000/message/chat/list?userId=${userId}`,
            {
                headers: {
                    "authorization": `Bearer ${token}`
                }
            }

        );

        return {
            result: response.data,
            response: response
        };

    } catch (error) {
        if (error.response) {
            console.log("Error in Message List Response is ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            }
        }
        else if (error.request) {
            console.log("Error in Message Request is :", error.request);
            return {
                result: error.request,
                response: error.request
            }
        }
        else {
            console.log("Error is ", error.message);
            return {
                result: error.message,
                response: error
            }
        }
    }
}

export const sendMessage = async (data) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        const response = await axios.post(
            `http://localhost:8000/message/send`,
            data,
            {
                headers: {
                    "Content-Type": "application/json",
                    "authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };

    } catch (error) {
        if (error.response) {
            console.log("Error in Message List Response is ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            }
        }
        else if (error.request) {
            console.log("Error in Message Request is :", error.request);
            return {
                result: error.request,
                response: error.request
            }
        }
        else {
            console.log("Error is ", error.message);
            return {
                result: error.message,
                response: error
            }
        }
    }
}

export const loadMessages = async (senderId, receiverId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.get(
            `http://localhost:8000/message/load?senderId=${senderId}&receiverId=${receiverId}`,
            {
                headers: {
                    "authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };

    } catch (error) {
        if (error.response) {
            console.log("Error in Load Messages Response is ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            }
        }
        else if (error.request) {
            console.log("Error in Load Messages Request is :", error.request);
            return {
                result: error.request,
                response: error.request
            }
        }
        else {
            console.log("Error is ", error.message);
            return {
                result: error.message,
                response: error
            }
        }
    }
}