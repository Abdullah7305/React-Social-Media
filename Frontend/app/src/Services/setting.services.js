import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

export const updateAccountStatus = async (userId, status) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.patch(
            `${BASE_URL}/user/accountStatus/${userId}`,
            { status },
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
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
                result: { message: "No response from server" },
                response: error.request
            };
        } else {
            console.log("Error in message is : ", error.message);
            return {
                result: { message: error.message },
                response: error
            };
        }
    }
};
