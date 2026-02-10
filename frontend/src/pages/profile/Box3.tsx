import React, { useEffect, useState } from "react";
import "../../css/profile/box.css";
import "../../css/profile/box3.css";

// Avatars generated using DiceBear (https://avatars.dicebear.com/)
// https://avatars.dicebear.com/api/bottts/user3.svg
import avatar1 from "../../assets/avatars/avatar.svg";
import avatar2 from "../../assets/avatars/avatar1.png";
import avatar3 from "../../assets/avatars/avatar2.svg";
import avatar4 from "../../assets/avatars/avatar3.svg";
import avatar5 from "../../assets/avatars/avatar4.svg";

interface Friend {
  id: string;
  username: string;
  isOnline: boolean;
}

//avatars array
const avatars = [
  avatar1, avatar2, avatar3, avatar4, avatar5
];

const Box3: React.FC = () => {

  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [friends, setFriends] = useState<Friend[]>([]);

  const fetchFriends = async () => {
    try {
      const res = await fetch("/api/friends/show", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch friends");
      const data: Friend[] = await res.json();
      setFriends(data);
    } catch (err) {
		
      console.error(err);
    }
  };

  
  const handleAddFriend = async () => {
    if (!username.trim()) return;
    
    try {
      const res = await fetch("/api/friends/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ username }),
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message);
      
      setMessage(`User ${username} added successfully!`);
      setUsername("");
      fetchFriends();
    } catch (err: any) {
      setMessage(err.message);
    }

    setTimeout(() => setMessage(""), 2000);
  };
  
  useEffect(() => {
    fetchFriends();
    // Poll every 5 seconds for online status
    const interval = setInterval(fetchFriends, 5000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="box">
      <p>Connect with your friends!</p>

      <div className="box3-content">
        {/* Add Friend */}
        <div className="add-friend">
          <input
            type="text"
            placeholder="Enter username..."
            className="friend-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button className="add-button" onClick={handleAddFriend}>
            Add
          </button>
        </div>

        {message && <p className="status-text">{message}</p>}

        {/* Friends List */}
        <div className="friends-list">
          <p>Your Network</p>
            {friends.length === 0 && <p className="no-friends">No friends yet!</p>}
            <ul>
              {friends.map((friend) => (
              <li key={friend.id}>
                <div className="friend-info">
                  <span className={`status-dot ${friend.isOnline ? "online" : "offline"}`}></span>
                  <span className="friend-name">{friend.username}</span>
                </div>
                <span className="friend-status">{friend.isOnline ? "Online" : "Offline"}</span>
              </li>
        ))}
            </ul>
        </div>

        {/* Avatar Gallery */}
        {/* <div className="avatar-train-container">
          <div className="avatar-track">
            {avatars.map((url, i) => (
              <img key={i} src={url} alt={`avatar-${i}`} className="avatar-thumb" />
            ))} */}
            {/* loop */}
            {/* {avatars.map((url, i) => (
              <img key={`loop-${i}`} src={url} alt={`avatar-loop-${i}`} className="avatar-thumb" />
            ))} */}
          {/* </div>
      </div> */}

      </div>
    </div>
  );
};

export default Box3;

