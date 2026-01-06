import React, { useEffect, useState } from "react";
import "../../css/profile/box.css";
import "../../css/profile/box1.css";
import defaultAvatar from "../../assets/avatars/default.jpg";

const Box1: React.FC = () => {
  const [avatar, setAvatar] = useState(defaultAvatar);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const isOnline = true;

    // --- Load username + email from backend ---
  useEffect(() => {
    const fetchMe = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("http://localhost:3000/auth/me", {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`},
        });

        if (!res.ok) {
          console.error("Failed to fetch user info");
          return;
        }
        console.log("Fetch status:", res.status);
        const data = await res.json();
        setUsername(data.username ?? "");
        setEmail(data.email ?? "");
        console.log("Response data:", data);
      } catch (err) {
        console.error("Error fetching user info:", err);
      }
    };

    fetchMe();
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  // --- Save username/email to backend ---
  const saveUsername = async (username: string) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const res = await fetch('http://localhost:3000/update/username', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ username }),
    });
      const data = await res.json();
      console.log("Fetch status:", res.status);
      console.log("Response data:", data);

    if (!res.ok) {
      console.error('Failed to update username:', data.message);
      return;
    }

    console.log('Updated user:', data);

  // update localStorage
  const stored = localStorage.getItem('user');
  const parsed = stored ? JSON.parse(stored) : {};
  localStorage.setItem('user', JSON.stringify({ ...parsed, username: data.username }));
  };

  const saveEmail = async (email: string) => {
  const token = localStorage.getItem('token');
  if (!token) return;

  const res = await fetch('http://localhost:3000/update/email', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ email }),
  });
  
  const data = await res.json();
  if (!res.ok) {
    console.error('Failed to update email:', data.message);
    return;
  }

  console.log('Updated user:', data);

  //update localStorage
  const stored = localStorage.getItem('user');
  const parsed = stored ? JSON.parse(stored) : {};
  localStorage.setItem('user', JSON.stringify({ ...parsed, email: data.email }));
};

  return (
    <div className="box box-profile">
      {/* Avatar */}
      <div className="avatar-wrapper">
        <img src={avatar} alt="avatar" />
        <label className="avatar-overlay">
          Edit
          <input type="file" accept="image/*" onChange={handleAvatarChange} />
        </label>
      </div>

      {/* Username (optional, editable) */}
      <div className="field">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <button onClick={() => saveUsername(username)}>✔</button>

      </div>

      {/* Email (always present) */}
      <div className="field">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <button onClick={() => saveEmail(email)}>✔</button>
      </div>

      {/* Status */}
      <div className="status">
        <span className={`dot ${isOnline ? "online" : "offline"}`} />
        {isOnline ? "Online" : "Offline"}
      </div>
    </div>
  );
};

export default Box1;
