import { memo, useEffect, useState } from 'react';
import { sendMessage, loadMessages } from '../Services/message.services';
import { getSocket } from '../socket';

const ChatArea = ({ user }) => {

    const [messages, setMessages] = useState([]);


    const [data, setData] = useState({
        senderId: '',
        receiverId: '',
        mesgText: ''
    });


    const userStr = localStorage.getItem('user');
    const loggedInId = userStr ? (JSON.parse(userStr)._id || JSON.parse(userStr).id) : null;

    useEffect(() => {
        const fetchMessages = async () => {
            if (!loggedInId || !user) return;
            const receiverId = user._id || user.id;
            const resData = await loadMessages(loggedInId, receiverId);
            if (resData.response && resData.response.status >= 200 && resData.response.status < 300) {
                setMessages(resData.result.userMessages || []);
            }
        };
        fetchMessages();
    }, [loggedInId, user]);

    useEffect(() => {
        const socket = getSocket();
        if (socket) {
            const handleNewMessage = (newMessage) => {
                const currentChatUserId = user._id || user.id;
                // Only add message if it's from the person we're currently chatting with
                if (newMessage.sender === currentChatUserId) {
                    setMessages((prev) => [...prev, newMessage]);
                }
            };

            socket.on('send-message', handleNewMessage);

            return () => {
                socket.off('send-message', handleNewMessage);
            };
        }
    }, [user]);

    const sendMessageRequest = async () => {
        try {
            if (!loggedInId || !data.mesgText.trim()) return;
            const messageData = {
                senderId: loggedInId,
                receiverId: user._id || user.id,
                mesgText: data.mesgText
            };
            // Send to backend
            const responseData = await sendMessage(messageData);
            const { result, response } = responseData;
            if (response && response.status >= 200 && response.status < 300) {
                const newMessage = result.message || { sender: loggedInId, text: data.mesgText };
                setMessages(prev => [...prev, newMessage]);
                setData(prev => ({ ...prev, mesgText: '' }));
            }
        } catch (error) {
            console.log(error);
        }
    };


    const handleChange = (e) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="flex flex-col h-full bg-gray-900 text-white">

            <div className="p-4 border-b border-gray-800 bg-gray-900 sticky top-0">
                <h2 className="text-lg font-bold">{user.username || "Select a Chat"}</h2>
            </div>


            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {messages.map((msg, index) => {
                    const isMe = (msg.userId || msg.sender) === loggedInId;

                    return (
                        <div
                            key={index}
                            className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm shadow-md ${isMe
                                    ? 'bg-blue-600 text-white rounded-tr-none'
                                    : 'bg-gray-800 text-gray-200 rounded-tl-none'
                                    }`}
                            >
                                <p>{msg.text}</p>
                                <span className="text-[10px] opacity-50 block mt-1 text-right">
                                    12:00 PM
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>


            <div className="p-4 bg-gray-900 border-t border-gray-800">
                <div className="flex items-center gap-2 bg-gray-800 rounded-full px-4 py-2">
                    <input
                        type="text"
                        name="mesgText"
                        value={data.mesgText}
                        onChange={handleChange}
                        placeholder="Type a message..."
                        className="flex-1 bg-transparent border-none outline-none text-sm py-1"
                    />
                    <button
                        onClick={sendMessageRequest}
                        className="text-blue-500 font-semibold hover:text-blue-400 transition-colors cursor-pointer"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

export default memo(ChatArea);