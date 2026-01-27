import React, { useEffect, useState } from "react";
import "../../css/profile/box.css";
import "../../css/profile/box1.css";
import QRCode from 'qrcode';
import { useAvatarUpload } from './hooks/useAvatarUpload';


//we need it to accept prop from profile.ts
interface Box1Props {
	setIsOnline?: (online: boolean) => void; // callback for parent
}

const Box1: React.FC = () => {
	const [avatar, setAvatar] = useState<string | null>(null);
  const { uploadAvatar, loading } = useAvatarUpload("/api/avatar/me");
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [savedUsername, setSavedUsername] = useState(false);
	const [savedEmail, setSavedEmail] = useState(false);
	const [isOnlineLocal, setIsOnlineLocal] = useState(true);
  const [notification, setNotification] = useState<string | null>(null);
	// 2FA States
	const [twoFAEnabled, setTwoFAEnabled] = useState(false);
	const [qrCode, setQrCode] = useState<string | null>(null); //Stock qrCode receive by the back
	const [totpCode, setTotpCode] = useState("");
	const [showQrSetup, setShowQrSetup] = useState(false);

  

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
          // console.error("Failed to fetch user info");
          return;
        }
        // console.log("Fetch status:", res.status);
        const data = await res.json();
        setUsername(data.username ?? "");
        setEmail(data.email ?? "");
		setTwoFAEnabled(data.twoFAEnabled ?? false)

      const avatarRes = await fetch("/api/avatar/me", {
            headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!avatarRes.ok) throw new Error("Failed to fetch avatar");

        const blob = await avatarRes.blob();
        //console.log(blob.type, blob.size);

        const imageUrl = URL.createObjectURL(blob);
        setAvatar(imageUrl);

        //console.log("Response data:", data);

      } catch (err) {
        // console.error("Error fetching user info:", err);
        alert("⚠ Something went wrong while fetching user info.");
      }
    };

    fetchMe();
  }, []);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 5000); // 5 sec
  };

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
      // console.log("Fetch status:", res.status);
      // console.log("Response data:", data);

    if (!res.ok) {
      showNotification(`⚠ ${data.message || "Something went wrong."}`);
      //console.error('Failed to update username:', data.message);
      return;
    }

    // for the sign tick
    setSavedUsername(true);
    setTimeout(() => setSavedUsername(false), 1500);

    // console.log('Updated user:', data);

    // update localStorage
    const stored = localStorage.getItem('user');
    const parsed = stored ? JSON.parse(stored) : {};
    localStorage.setItem('user', JSON.stringify({ ...parsed, username: data.username }));
    }
    catch (err)
    {
      // console.error(err);
      alert("something went wrong in username sesssion.")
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
    showNotification(`⚠ ${data.message || "Something went wrong."}`);
    //console.error('Failed to update email:', data.message);
    return;
  }
  // for the sign
  setSavedEmail(true);
  setTimeout(() => setSavedEmail(false), 1500);

  // console.log('Updated user:', data);

  //update localStorage
  const stored = localStorage.getItem('user');
  const parsed = stored ? JSON.parse(stored) : {};
  localStorage.setItem('user', JSON.stringify({ ...parsed, email: data.email }));

   } catch (err) {
    // console.error(err);
      alert("something went wrong in email sesssion.")

    }
};

	// Enabled 2 FA: ask qrCode to the back
	const handleEnabled2FA = async () => {
		const token = localStorage.getItem("token"); //take token JWT stock in browser
		if (!token)
			return;
		try {
			const res = await fetch("/api/2fa/enable", {
				method: "POST",
				headers: {
					Authorization: `bearer ${token}`,
				},
			});
			const data = await res.json(); // Convert JSON response
			if (!res.ok) {
				alert(data.message || "Failed to enable 2FA");
				return;
			}
			// setQrCode(data.QRCode); //URL qrCode
			// console.log("2FA Enable response:", data);
			
			if (data.otpauthUrl) {
				const qrCodeDataUrl = await QRCode.toDataUrl(data.otpauthUrl);
				setQrCode(qrCodeDataUrl);
			}
			else if (data.qrCode)
				setQrCode(data.qrCode);
			setShowQrSetup(true); // trigger display qrCode in JSX
		}
		catch (err) {
			// console.error("Error enabling 2FA:", err);
			alert("Error enabling 2FA");
		}
	}

	// Verify the TOTP Code
	const handleVerify2FA = async () => {
		const token = localStorage.getItem("token");
		if (!token)
			return;
		try {
			const res = await fetch("/api/2fa/verify", {
				method: "POST",
				headers:{
					"Content-Type": "application/json", // send JSON
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify({ code: totpCode }),
			});
			const data = await res.json();
			if (!res.ok) {
				alert(data.message || "Invalid code");
				return;
			}
			setTwoFAEnabled(true);
			setShowQrSetup(false);
			setQrCode(null);
			setTotpCode("");
			alert("2FA activated successfully!");
		}
		catch (err) {
			// console.error("Error verifying 2FA:", err);
			alert("Verification error");
		}
	}

	// Disable 2FA
	const handleDisable2FA = async() => {
		if (!confirm("Are you sure you want to disable 2FA ?"))
			return;
		const token = localStorage.getItem("token");
		if (!token)
			return;
		try {
			const res = await fetch("/api/2fa/disable", {
				method: "POST",
				headers: {
					authorization: `Bearer ${token}`,
				},
			});
			const data = await res.json();
			if (!res.ok) {
				alert(data.message || "Failed to disable 2FA");
				return;
			}
			setTwoFAEnabled(false);
			alert("2FA disabled successfully");
		}
		catch (err) {
			// console.error("Error disabling 2FA:", err);
			alert("Error disabling 2FA");
		}
	};

  // parent wants to change online status
  const handleSetOnline = (online: boolean) => {
    setLocalIsOnline(online);
    if (setIsOnline) setIsOnline(online);
  }

   const handleAvatarChange = async ( e: React.ChangeEvent<HTMLInputElement> ) => {
  const file = e.target.files?.[0];
    if (!file) return;

    const token = localStorage.getItem("token");
    
    try {
    await uploadAvatar(file);
    // console.log("Fetching updated avatar from /api/avatar/me");
    const avatarRes = await fetch("/api/avatar/me", { // refresh avatar
      headers: { Authorization: `Bearer ${token}` },
    });
    // console.log("Avatar fetch status:", avatarRes.status);
    if (!avatarRes)
    {
      throw new Error("Failed to fetch /me");
    }

    const blob = await avatarRes.blob();
    // console.log("Avatar blob type:", blob.type, "size:", blob.size);
    setAvatar(URL.createObjectURL(blob));
    } catch (err) {
        // console.error("Fetch profile error:", err);
        alert("Fetch profile error");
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
    // console.error(err);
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

      {/* Toast notification */}
      {notification && (
       <div className="notification-toast">{notification}</div>
      )}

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
      {/* 2FA */}
		<div className="twofa-section">
		  <h3>Two-Factor Authentication</h3>
		  
		  {/* 2FA active, button to disable*/}
		  {twoFAEnabled ? (
		    <div className="twofa-enabled">
		      <p>✅ 2FA is enabled</p>
		      <button onClick={handleDisable2FA} className="btn-disable">
		        Disable 2FA
		      </button>
		    </div>
		  
		  /* Displat qrCode*/
		  ) : showQrSetup ? (
		    <div className="twofa-setup">
		      <p>Scan this QR code with Google Authenticator:</p>
		      
		      {/* Display qrCode Screen */}
		      <img src={qrCode!} alt="QR Code" className="qr-code" />
		      
		      <p>Then enter the 6-digit code:</p>
		      
		      <input
		        type="text"
		        value={totpCode}
		        onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
		        placeholder="000000"
		        maxLength={6}
		        className="totp-input"
		      />
		      
		      <button 
		        onClick={handleVerify2FA} 
		        disabled={totpCode.length !== 6}
		        className="btn-verify"
		      >
		        Verify & Activate
		      </button>
		      
		      {/* button cancel */}
		      <button 
		        onClick={() => {
		          setShowQrSetup(false);
		          setQrCode(null);
		          setTotpCode("");
		        }}
		        className="btn-cancel"
		      >
		        Cancel
		      </button>
		    </div>
		  
  /* 2FA disable, button to activate */
  ) : (
    <div className="twofa-disabled">
      <p>🔓 2FA is not enabled</p>
      <button onClick={handleEnabled2FA} className="btn-enable">
        Enable 2FA
      </button>
    </div>
  )}
</div>
    </div>
  );
};

export default Box1;
