import api from "../../utils/api";

export const fetchReviews = async (page = 0, size = 10) => {
  const response = await api.get(`/forum/getallreviews/${page}/${size}`);
  return response.data;
};
