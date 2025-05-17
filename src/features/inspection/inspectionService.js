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
  
      console.log(params);
      const response = await api.post(`/inspection/filter/${page}/${size}`, params);
      console.log("Filtered Inspection Response:", response.data);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

export const fetchInspections = async (page = 0, size = 10) => {
  const response = await api.get(`/inspection/getallinspection/${page}/${size}`);
  return response.data;
};
