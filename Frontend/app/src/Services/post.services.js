import axios from 'axios';

export const createPostRequest = async (userId, data) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.post(
            `http://localhost:8000/post/${userId}`,
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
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
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const loadAllPosts = async (userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.get(
            `http://localhost:8000/post/allposts?userId=${userId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        console.log("Response from API:", response);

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
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const postLike = async (postId, userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.post(
            `http://localhost:8000/post/likes`,
            { postId, userId },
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
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const postComment = async (userId, postId, commentText) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.post(
            `http://localhost:8000/post/user/comment/${userId}`,
            { postId, commentText },
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );
        console.log("Response from API:", response);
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
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const loadPostComment = async (postId, userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.get(
            `http://localhost:8000/post/comments/${postId}?userId=${userId}`,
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
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const deletePostApi = async (postId, userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.delete(
            "http://localhost:8000/post/delete",
            {
                headers: {
                    "authorization": `Bearer ${token}`
                },
                data: { postId, userId }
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
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};


export const updatePostApi = async (postId, data) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.put(
            `http://localhost:8000/post/edit/${postId}`,
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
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
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const loadPostsByUserId = async (userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.get(
            `http://localhost:8000/user/posts/${userId}`,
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
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};
