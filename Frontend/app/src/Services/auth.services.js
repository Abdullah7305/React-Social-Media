import axios from 'axios'

export const signupRequest = async (data) => {
    try {
        const response = await axios.post(
            'http://localhost:8000/auth/signup',
            data,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data)
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request)
            return {
                result: error.request.data,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message)
            return {
                result: error.message,
                response: error
            };
        }
    }
}

export const signinRequest = async (data) => {
    try {
        const response = await axios.post(
            'http://localhost:8000/auth/login',
            data,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data)
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request)
            return {
                result: error.request.data,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message)
            return {
                result: error.message,
                response: error
            };
        }
    }
}

