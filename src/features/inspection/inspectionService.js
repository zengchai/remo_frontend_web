import api from "../../utils/api";

export const fetchFilteredInspections = async (page, size, filters = {}) => {
  const params = {
    ...filters,
  };

  // Remove undefined filters
  Object.keys(params).forEach(
    (key) => params[key] === undefined && delete params[key]
  );

  const response = await api.post(`/inspection/filter/${page}/${size}`, params);
  return response.data;
};

export const fetchInspections = async (page = 0, size = 10) => {
  const response = await api.get(
    `/inspection/getallinspection/${page}/${size}`
  );
  return response.data;
};

export const fetchInspectionStatusByIds = async (ids) => {
  const response = await api.post(`/inspection/getstatus`, ids);
  return response.data;
};

export const handleDeleteInspection = async (id) => {
  return await api.delete(`/inspection/delete/${id}`);
};

export const fetchInspectionsById = async (id) => {
  const response = await api.get(`/inspection/get/${id}`);
  return response.data;
};

export const updateInspectionReport = async (id, payload) => {
  const response = await api.put(
    `/inspection/updateinspectionreport/${id}`,
    payload
  );
  return response.data;
};

export const updateInspectionStatus = async (id, payload) => {
  const response = await api.put(`/inspection/updatestatus/${id}`, payload, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const fetchAllShops = async () => {
  const response = await api.get("/inspection/getallshop");
  return response.data;
};

export const fetchShopImageId = async (id) => {
  try {
    const response = await api.get(`/inspection/shop/images/${id}`, {
      responseType: "blob", // Important for images
    });

    // Convert blob to a usable image URL
    return URL.createObjectURL(response.data);
  } catch (error) {
    console.error("Failed to fetch image blob:", error);
    return null;
  }
};

export const createShop = async (metadata, file) => {
  const formData = new FormData();
  formData.append(
    "metadata",
    new Blob([JSON.stringify(metadata)], { type: "application/json" })
  );
  if (file) {
    formData.append("file", file);
  }

  const response = await api.post("/inspection/shop/create", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
