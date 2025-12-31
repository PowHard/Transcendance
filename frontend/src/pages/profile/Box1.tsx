// import React from "react";
// import { useEffect, useState } from "react";
// import "../../css/profile/box.css";
// import "../../css/profile/box1.css";
// import defaultAvatar from "../../assets/avatars/default.jpg";


// const Box1: React.FC = () => {
//   const [avatar, setAvatar] = React.useState(defaultAvatar);
//   const [username, setUsername] = React.useState("");
//   const [email, setEmail] = React.useState("");
//   const isOnline = true;

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setAvatar(URL.createObjectURL(file));
//     }
//   };

//     useEffect(() => {
//     const user = localStorage.getItem("user");
//     if (user) {
//       const parsed = JSON.parse(user);
//       setUsername(parsed.username);
//       setEmail(parsed.email);
//     }
//   }, []);

//   const saveEmail = () => {
//     console.log("Save email:", email);
//   };

//   return (
//     <div className="box box-profile">
//       {/* Avatar */}
//       <div className="avatar-wrapper">
//         <img src={avatar} alt="avatar" />
//         <label className="avatar-overlay">
//           Edit
//           <input type="file" accept="image/*" onChange={handleAvatarChange} />
//         </label>
//       </div>

//       {/* Username */}
//       <div className="field">
//         <input
//           type="text"
//           value={username || ""}
//           onChange={(e) => setUsername(e.target.value)}
// 		  placeholder="Username"
//         />
//         <button title="Save username">✔</button>
//       </div>

//       {/* Email */}
//       <div className="field">
//         <input
//           type="email"
//           value={email || ""}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="Email"
//         />
//         <button onClick={saveEmail}>✔</button>
// 		</div>
//       {/* Status */}
//       <div className="status">
//         <span className={`dot ${isOnline ? "online" : "offline"}`} />
//         {isOnline ? "Online" : "Offline"}
//       </div>
//     </div>
//   );
// };

// export default Box1;

import React, { useEffect, useState } from "react";
import "../../css/profile/box.css";
import "../../css/profile/box1.css";
import defaultAvatar from "../../assets/avatars/default.jpg";

const Box1: React.FC = () => {
  const [avatar, setAvatar] = useState(defaultAvatar);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const isOnline = true;

  useEffect(() => {
    const raw = localStorage.getItem("user");
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw);
      setUsername(parsed.username ?? "");
      setEmail(parsed.email ?? "");
    } catch (e) {
      console.error("Invalid user in localStorage:", raw);
    }
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  // ✅ ALWAYS MERGE — NEVER OVERWRITE
  const saveUsername = () => {
    const raw = localStorage.getItem("user");
    const parsed = raw ? JSON.parse(raw) : {};

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...parsed,
        username,
      })
    );
  };

  const saveEmail = () => {
    const raw = localStorage.getItem("user");
    const parsed = raw ? JSON.parse(raw) : {};

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...parsed,
        email,
      })
    );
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
        <button onClick={saveUsername}>✔</button>
      </div>

      {/* Email (always present) */}
      <div className="field">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <button onClick={saveEmail}>✔</button>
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
