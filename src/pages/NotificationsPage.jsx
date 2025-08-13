import { useState, useEffect } from "react";
import "../styles/Notifications.css";

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("userId"); // stored after login

  useEffect(() => {
    if (!userId) return;

    const fetchNotifications = async () => {
      try {
        const res = await fetch(`http://localhost:8090/friends/pending/${userId}`);
        const data = await res.json();

        // Fetch usernames for each sender
        const withUsernames = await Promise.all(
          data.map(async (notif) => {
            try {
              const userRes = await fetch(`http://localhost:8081/auth/users/${notif.senderId}`);
              const userData = await userRes.json();
              return { ...notif, senderName: userData.username };
            } catch {
              return { ...notif, senderName: `User ${notif.senderId}` };
            }
          })
        );

        // Sort newest first
        withUsernames.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        setNotifications(withUsernames);
      } catch (err) {
        console.error("Error fetching notifications:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [userId]);

  const handleAction = async (id, action) => {
    try {
      await fetch(`http://localhost:8090/friends/${action}/${id}`, {
        method: "POST",
      });
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      console.error(`Error ${action} request:`, err);
    }
  };

  if (loading) return <p className="loading">Loading notifications...</p>;

  return (
    <div className="notifications-page">
      <h2>Notifications</h2>
      {notifications.length === 0 ? (
        <p className="no-notifications">No new notifications</p>
      ) : (
        <ul className="notification-list">
          {notifications.map((notif) => (
            <li key={notif.id} className="notification-item">
              <div className="notif-user-info">
                <div className="notif-avatar">
                  {notif.senderName.charAt(0).toUpperCase()}
                </div>
                <span><b>{notif.senderName}</b> sent you a friend request</span>
              </div>
              <div className="notification-actions">
                <button className="accept-btn" onClick={() => handleAction(notif.id, "accept")}>
                  Accept
                </button>
                <button className="decline-btn" onClick={() => handleAction(notif.id, "decline")}>
                  Decline
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotificationsPage;
