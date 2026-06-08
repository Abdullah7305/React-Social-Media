import { memo, useEffect, useState } from 'react';
import ChatUserList from '../Components/ChatUserList';
import ChatArea from '../Components/ChatArea';
import { loadUserChatList } from '../Services/message.services';


const Messages = () => {
  const [chatArea, setChatArea] = useState(false);
  const [chatUser, setChatUser] = useState({
    id: '',
    username: ''
  });
  const [loading, setLoading] = useState(true);
  const [chatList, setChatList] = useState([]);
  useEffect(() => {
    const fetchUserList = async () => {
      try {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
          setLoading(false);
          return;
        }
        const user = JSON.parse(userStr);
        const userId = user._id || user.id;

        const responseData = await loadUserChatList(userId)
        const { result, response } = responseData;

        if (response && response.status >= 200 && response.status < 300) {
          console.log("User lis for chat is ", result);
          setChatList(result.following || []);
        }
        else {
          console.log("Failed to fetch Post: ", result);
        }
      } catch (error) {
        console.log("Error loading Post: ", error);
      }
      finally {
        setLoading(false);
      }
    };

    fetchUserList();
  }, [])

  return (
    <div className='flex '>
      <ChatUserList users={chatList} enableChatArea={setChatArea} selectChatUser={setChatUser} />
      <div className='w-screen'>
        {
          chatArea && chatUser ? <ChatArea user={chatUser} /> : ''
        }
      </div>
    </div>
  );
};

export default memo(Messages);