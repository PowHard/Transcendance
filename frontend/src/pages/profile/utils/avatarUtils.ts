export const uploadAvatar = async (file: File, token: string): Promise<string> => {
  if (!file) return "../../../assets/avatars/default.jpg";

  const formData = new FormData();
  formData.append("avatar", file);

  try {
    const res = await fetch("/api/update/avatar", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to upload avatar");

    return data.avatarUrl; // return URL
  } catch (err) {
    // console.error("Error uploading avatar:", err);
    return "/uploads/avatars/default.png"; // fallback
  }
};
