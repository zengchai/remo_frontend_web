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
