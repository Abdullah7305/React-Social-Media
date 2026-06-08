import { memo, useState } from 'react';
import defaultAvatar from '../assets/user.png'

const ChatUserList = ({ users, enableChatArea, selectChatUser }) => {
    const [activeUser, setActiveUser] = useState(null);


    const selectChatArea = (userId, username) => {
        enableChatArea(true);
        selectChatUser({ id: userId, username: username })
        setActiveUser(userId);
    }

    return (

        <div className="w-100 h-screen bg-gray-950 border-r border-gray-800 p-3 flex flex-col text-gray-100">

            <div className="px-3 pb-4 pt-2">
                <h2 className="text-xl font-bold tracking-tight">Messages</h2>
            </div>

            <ul className="space-y-1 overflow-y-auto custom-scrollbar">
                {users.map((user) => {
                    const isActive = activeUser === user._id;

                    return (
                        <li key={user._id}>
                            <button
                                onClick={() => selectChatArea(user._id, user.username)}
                                className={`
                                    w-full cursor-pointer flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ease-in-out group
                                    ${isActive ? 'bg-gray-800 shadow-sm' : 'hover:bg-gray-800/50 bg-transparent'}
                                `}
                            >
                                <div className="relative shrink-0">
                                    <img
                                        src={user.src || defaultAvatar}

                                        alt={`${user.name}'s avatar`}
                                        loading="lazy"
                                        className="w-12 h-12 rounded-full object-cover border border-gray-700"
                                    />

                                </div>

                                <div className="flex flex-col items-start overflow-hidden w-full">
                                    <span className={`font-semibold truncate w-full text-left ${isActive ? 'text-white' : 'text-gray-200 group-hover:text-white'}`}>
                                        {user.username}
                                    </span>

                                    <span className="text-sm text-gray-400 truncate w-full text-left">
                                        Tap to chat...
                                    </span>
                                </div>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </div>
    );
};

export default memo(ChatUserList);