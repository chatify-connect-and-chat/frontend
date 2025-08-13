import { useEffect, useState, useRef } from "react";
import SockJS from "sockjs-client";
import { over } from "stompjs";
import "../styles/Chat.css";

let stompClient = null;

const ChatWindow = ({ selectedChat }) => {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const userId = parseInt(localStorage.getItem("userId"), 10);
  const messagesEndRef = useRef(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Connect WebSocket on first load
  useEffect(() => {
    if (!selectedChat) return;

    if (!stompClient || !stompClient.connected) {
      const socket = new SockJS("http://localhost:8083/ws"); // your WebSocket endpoint
      stompClient = over(socket);
      stompClient.connect({}, () => {
        // Subscribe to private queue
        stompClient.subscribe(`/user/${userId}/queue/messages`, (msg) => {
          const newMsg = JSON.parse(msg.body);
          if (
            (newMsg.senderId === selectedChat.id && newMsg.receiverId === userId) ||
            (newMsg.senderId === userId && newMsg.receiverId === selectedChat.id)
          ) {
            setMessages((prev) => [...prev, newMsg]);
          }
        });
      });
    }

    // Load previous chat history
    fetch(`http://localhost:8083/messages/${userId}/${selectedChat.id}`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error("Error loading chat history:", err));

  }, [selectedChat, userId]);

  const sendMessage = () => {
    if (messageText.trim() && stompClient) {
      const chatMessage = {
        senderId: userId,
        receiverId: selectedChat.id,
        content: messageText,
      };
      stompClient.send("/app/chat.private", {}, JSON.stringify(chatMessage));
      setMessages((prev) => [...prev, chatMessage]);
      setMessageText("");
    }
  };

  if (!selectedChat) {
    return (
      <div className="chat-window empty">
        <p>Select a friend to start chatting</p>
      </div>
    );
  }

  return (
    <div className="chat-window">
      {/* Header */}
      <div className="chat-window-header">
        <div className="chat-window-avatar">
          {selectedChat.username?.charAt(0).toUpperCase()}
        </div>
        <span className="chat-window-name">{selectedChat.username}</span>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.length === 0 && (
          <p className="system-msg">
            You can now chat with {selectedChat.username} securely. Your messages are end-to-end encrypted.
          </p>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message ${
              msg.senderId === userId ? "sent" : "received"
            }`}
          >
            {msg.content}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Message..."
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button className="send-btn" onClick={sendMessage}>
          ➤
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
