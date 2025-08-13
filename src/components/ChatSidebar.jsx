import { useState, useEffect } from "react";
import { FaBars, FaSearch, FaBell, FaUser, FaCog } from "react-icons/fa";
import "../styles/ChatSidebar.css";
import { useNavigate } from "react-router";

const ChatSidebar = () => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const userId = localStorage.getItem("userId");

  // Fetch notification count
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch(`http://localhost:8090/friends/pending/${userId}`);
        const data = await res.json();
        setNotificationCount(data.length);
      } catch (err) {
        console.error("Error fetching notifications count:", err);
      }
    };

    fetchCount();

    // Optional: refresh every 15s
    const interval = setInterval(fetchCount, 15000);
    return () => clearInterval(interval);
  }, [userId]);

  return (
    <div className={`chat-sidebar ${isExpanded ? "expanded" : ""}`}>
      <div className="sidebar-top">
        {/* Hamburger menu */}
        <div
          className="sidebar-icon"
          onClick={() => setIsExpanded(!isExpanded)}
          title="Menu"
        >
          <FaBars />
        </div>

        {/* Search */}
        <div className="sidebar-icon" onClick={()=>navigate("/search")} title="Search">
          <FaSearch />
          {isExpanded && <span className="icon-label">Search</span>}
        </div>

        {/* Notifications */}
        <div
          className="sidebar-icon notification-icon"
          onClick={()=>navigate("/notifications")}
          title="Notifications"
        >
          <FaBell />
          {notificationCount > 0 && (
            <span className="notification-badge">{notificationCount}</span>
          )}
          {isExpanded && <span className="icon-label">Notifications</span>}
        </div>
      </div>

      <div className="sidebar-bottom">
        {/* Profile */}
        <div className="sidebar-icon" title="Profile">
          <FaUser />
          {isExpanded && <span className="icon-label">Profile</span>}
        </div>

        {/* Settings */}
        <div className="sidebar-icon" title="Settings">
          <FaCog />
          {isExpanded && <span className="icon-label">Settings</span>}
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;
