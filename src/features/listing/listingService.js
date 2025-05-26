// In features/listing/listingService.js
import api from "../../utils/api";

export const fetchFilteredListings = async (page, size, filters = {}) => {
  try {
    const params = {
      ...filters,
    };

    // Remove undefined filters
    Object.keys(params).forEach(
      (key) => params[key] === undefined && delete params[key]
    );

    const response = await api.post(`/listing/filter/${page}/${size}`, params);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const fetchListings = async (page = 0, size = 10) => {
  const response = await api.get(`/listing/getAll/${page}/${size}`);
  return response.data;
};

export const fetchListingDetail = async (id) => {
  const response = await api.get(`/listing/get/${id}`);
  return response.data;
};

export const fetchImageId = async (id) => {
  try {
    const response = await api.get(`/listing/images/${id}`, {
      responseType: "blob", // Important for images
    });

    // Convert blob to a usable image URL
    return URL.createObjectURL(response.data);
  } catch (error) {
    console.error("Failed to fetch image blob:", error);
    return null;
  }
};

export const updateListingStatus = async (id, status, remark) => {
  return await api.post(`/listing/updateStatus/${id}`, { status, remark });
};

export const handleDeleteListing = async (id) => {
   return await api.delete(`/listing/delete/${id}`);
};
