import api from "../../utils/api";

export const fetchUserImageId = async (id) => {
  try {
    const response = await api.get(`/user/images/${id}`, {
      responseType: "blob", // Important for images
    });

    // Convert blob to a usable image URL
    return URL.createObjectURL(response.data);
  } catch (error) {
    console.error("Failed to fetch image blob:", error);
    return null;
  }
};

export const fetchNewUsersCountPerMonth = async () => {
  const response = await api.get("/user/getNewUsersPerMonth");
  return response.data;
}

export const fetchActiveUsersCount = async (days) => {
  const response = await api.get(`/user/getActiveUsers/${days}`);
  return response.data;
}