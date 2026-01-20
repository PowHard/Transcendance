import React, { useEffect, useState } from "react";
import "../../css/profile/box.css";
import "../../css/profile/box1.css";
import { useAvatarUpload } from './hooks/useAvatarUpload';

//we need it to accept prop from profile.ts
interface Box1Props {
  setIsOnline?: (online: boolean) => void; // callback for parent
}

const Box1: React.FC = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [savedUsername, setSavedUsername] = useState(false);
  const [savedEmail, setSavedEmail] = useState(false);
  const [isOnlineLocal, setIsOnlineLocal] = useState(true);
  const [avatar, setAvatar] = useState<string | null>(null);
  const { uploadAvatar, loading } = useAvatarUpload("/api/avatar/me");

    // --- Load username + email from backend ---
  useEffect(() => {
    const fetchMe = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("/api/auth/me", {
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

      const avatarRes = await fetch("/api/avatar/me", {
        headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!avatarRes.ok) throw new Error("Failed to fetch avatar");

    const blob = await avatarRes.blob();
    console.log(blob.type, blob.size);

    const imageUrl = URL.createObjectURL(blob);
    setAvatar(imageUrl);
    } catch (err) {
      console.error("Error fetching user info:", err);
    }
  };

    fetchMe();
  }, []);

  // --- Save username/email to backend ---
  const saveUsername = async (username: string) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const res = await fetch("/api/update/username", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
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

    // for the sign tick
    setSavedUsername(true);
    setTimeout(() => setSavedUsername(false), 1500);

    console.log('Updated user:', data);

  // update localStorage
  const stored = localStorage.getItem('user');
  const parsed = stored ? JSON.parse(stored) : {};
  localStorage.setItem('user', JSON.stringify({ ...parsed, username: data.username }));
    
  }
  catch (err)
  {
    console.error(err);
  }
  };


  const saveEmail = async (email: string) => {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
        const res = await fetch("/api/update/email", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ email }),
        });
  
  const data = await res.json();
  if (!res.ok) {
    console.error('Failed to update email:', data.message);
    return;
  }
  // for the sign
  setSavedEmail(true);
  setTimeout(() => setSavedEmail(false), 1500);

  console.log('Updated user:', data);

  //update localStorage
  const stored = localStorage.getItem('user');
  const parsed = stored ? JSON.parse(stored) : {};
  localStorage.setItem('user', JSON.stringify({ ...parsed, email: data.email }));

   } catch (err) {
    console.error(err);
    }
};

  // parent wants to change online status
const handleSetOnline = (online: boolean) => {
  setLocalIsOnline(online);
  if (setIsOnline) setIsOnline(online);
}


//hangle avatar change
const handleAvatarChange = async ( e: React.ChangeEvent<HTMLInputElement> ) => {
  const file = e.target.files?.[0];
    if (!file) return;

    const token = localStorage.getItem("token");
    
    try {
    await uploadAvatar(file);
    console.log("Fetching updated avatar from /api/avatar/me");
    const avatarRes = await fetch("/api/avatar/me", { // refresh avatar
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("Avatar fetch status:", avatarRes.status);
    if (!avatarRes)
    {
      throw new Error("Failed to fetch /me");
    }

    const blob = await avatarRes.blob();
    console.log("Avatar blob type:", blob.type, "size:", blob.size);
    setAvatar(URL.createObjectURL(blob));
    } catch (err) {
        console.error("Fetch profile error:", err);
    }

  };
  
  const handleDeleteAccount = async () => {
  if (!confirm(" Are you sure ?")) return;
  const token = localStorage.getItem("token");
  try {
    const res = await fetch("/api/account/me", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      alert("Account deleted!");
      window.location.href = "/";
    } else {
      const data = await res.json();
      alert("Error: " + (data.message || "Cannot delete account."));
    }
  } catch (err) {
    console.error(err);
    alert("Please try again.");
  }
};
  return (
    <div className="box box-profile">
      {/* Avatar */}
      <div className="avatar-wrapper">
        {avatar && <img src={avatar} alt="avatar" />}
        <label className="avatar-overlay">
          {loading ? "Uploading..." : "Edit"}
          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={handleAvatarChange}
          />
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
        <span className={`tick ${savedUsername ? "visible" : ""}`}>✓</span>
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
        <span className={`tick ${savedEmail ? "visible" : ""}`}>✓</span>
      </div>

      {/* Status */}
      <div className="status">
        <span className={`dot ${isOnlineLocal ? "online" : "offline"}`} />
        {isOnlineLocal ? "Online" : "Offline"}
      </div>
    {/* Delete Account */}
      <div className="field delete-account mt-4">
          <button className="btn-delete" onClick={handleDeleteAccount}>
            Delete Account
          </button>
      </div>
    </div>
  );
};

export default Box1;
