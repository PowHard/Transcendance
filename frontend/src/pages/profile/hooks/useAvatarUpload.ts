import { useState } from 'react';

export function useAvatarUpload(url: string) {
  const [loading, setLoading] = useState(false);

  const uploadAvatar = async (file: File) => {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No token");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      // console.log("Uploading avatar file:", file.name, file.size, file.type);
      const res = await fetch(url, {
        method: 'PUT', 
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      // console.log("Upload response status:", res.status);
      if (!res.ok) throw new Error('Upload failed');
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.error(err);
      throw err;
    }
  };

  return { uploadAvatar, loading };
}
