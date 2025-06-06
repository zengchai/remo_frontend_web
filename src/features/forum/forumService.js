import api from "../../utils/api";

export const fetchReviews = async (page = 0, size = 10) => {
  const response = await api.get(`/forum/getallreviews/${page}/${size}`);
  return response.data;
};

export const handleDeleteReview = async (id) => {
  return await api.delete(`/forum/delete/${id}`);
};

export const fetchReviewDetailsById = async (id) => {
  const response = await api.get(`/forum/review/get/${id}`);
  return response.data;
};

export const fetchReviewImageId = async (id) => {
  try {
    const response = await api.get(`/forum/review/images/${id}`, {
      responseType: "blob", // Important for images
    });

    // Convert blob to a usable image URL
    return URL.createObjectURL(response.data);
  } catch (error) {
    console.error("Failed to fetch image blob:", error);
    return null;
  }
};

export const fetchForumList = async (page = 0, size = 10, filters = {}) => {
  const params = {
    ...filters,
  };

  // Remove undefined filters
  Object.keys(params).forEach(
    (key) => params[key] === undefined && delete params[key]
  );

  const response = await api.post(`/forum/filter/${page}/${size}`, params);
  return response.data;
};

export const fetchForumImageId = async (id) => {
  try {
    const response = await api.get(`/forum/images/${id}`, {
      responseType: "blob", // Important for images
    });

    // Convert blob to a usable image URL
    return URL.createObjectURL(response.data);
  } catch (error) {
    console.error("Failed to fetch image blob:", error);
    return null;
  }
};
