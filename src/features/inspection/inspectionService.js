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
  
      const response = await api.post(`/inspection/filter/${page}/${size}`, params);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

export const fetchInspections = async (page = 0, size = 10) => {
  const response = await api.get(`/inspection/getallinspection/${page}/${size}`);
  return response.data;
};

export const fetchInspectionStatusByIds = async (ids) => {
    const response = await api.post(`/inspection/getstatus`,ids);
    return response.data;
  };

  export const handleDeleteInspection = async (id) => {
    return await api.delete(`/inspection/delete/${id}`);
  }

  export const fetchInspectionsById = async (id) => {
    const response = await api.get(`/inspection/get/${id}`);
    return response.data;
  }
  export const updateInspection = async (id, payload) => {
    const response = await api.put(`/inspection/updateinspectionreport/${id}`, payload);
    return response.data;
  }