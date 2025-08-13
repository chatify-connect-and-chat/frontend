import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatSidebar from '../components/ChatSidebar';
import ChatWindow from '../components/ChatWindow';
import '../styles/Chat.css';

const ChatPage = () => {
  const navigate = useNavigate();
  const [friends, setFriends] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      fetch(`http://localhost:8090/friends/accepted/${userId}`)
        .then(res => res.json())
        .then(data => setFriends(data))
        .catch(err => console.error("Error fetching friends:", err));
    }
  }, [navigate, userId]);

  return (
    <div className="chat-page">
      <ChatSidebar />

      {/* Chat List */}
      <div className="chat-list">
        <h2 className="chat-list-heading">Chats</h2>
        <hr />
        {friends.length === 0 ? (
          <div className="chat-placeholder">
            No chats yet. Make friends to start chatting!
          </div>
        ) : (
          friends.map(friend => (
            <div
              key={friend.id}
              className="chat-list-item"
              onClick={() => setSelectedChat(friend)}
            >
              <div className="chat-avatar">
                {friend.username?.charAt(0).toUpperCase()}
              </div>
              <div className="chat-info">
                <p className="chat-username">{friend.username}</p>
                {/* Only show "Say hi!" for new friends (no message history yet) */}
                {!friend.hasChatted && (
                  <p className="chat-last-msg">
                    {friend.username} is now your friend. Say hi!
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Chat Window */}
      <ChatWindow selectedChat={selectedChat} />
    </div>
  );
};

export default ChatPage;
