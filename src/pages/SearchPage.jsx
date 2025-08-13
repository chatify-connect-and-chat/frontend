import { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import "../styles/Search.css";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [addedIds, setAddedIds] = useState([]); // Track added friends

  const senderId = localStorage.getItem("userId"); // Logged-in user ID

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      fetch(`http://localhost:8081/auth/users/search?query=${query}`)
        .then((res) => res.json())
        .then((data) => setResults(data))
        .catch((err) => console.error("Error fetching search results:", err));
    }, 300); // debounce

    return () => clearTimeout(timeoutId);
  }, [query]);

  const sendFriendRequest = async (receiverId) => {
    try {
      const res = await fetch(
        `http://localhost:8090/friends/request?senderId=${senderId}&receiverId=${receiverId}`,
        { method: "POST" }
      );

      if (res.ok) {
        setAddedIds((prev) => [...prev, receiverId]);
      } else {
        console.error("Failed to send request");
      }
    } catch (err) {
      console.error("Error sending friend request:", err);
    }
  };

  return (
    <div className="search-page">
      <div className="search-input-wrapper">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search by username..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="search-results">
        {results.length === 0 && query && (
          <p className="no-results">No users found</p>
        )}
        {results.map((user) => (
          <div key={user.id} className="search-result-item">
            <div className="search-user-info">
              <div className="search-user-avatar">
                {user.username?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="search-username">{user.username}</p>
              </div>
            </div>
            <button
              className="send-request-btn"
              onClick={() => sendFriendRequest(user.id)}
              disabled={addedIds.includes(user.id)}
            >
              {addedIds.includes(user.id) ? "Added" : "Add Friend"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
