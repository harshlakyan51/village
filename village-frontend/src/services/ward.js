import api from "./api";

export const getWards = async () => {
  const response = await api.get("/wards");
  return response.data;
};
export const getWardAnalytics = async () => {
  const response = await api.get("/analytics/wards");
  return response.data;
};

export const createWard = async (data) => {
  const response = await api.post("/wards", data);
  return response.data;
};

export const getWardById = async (id) => {
  const response = await api.get(`/wards/${id}`);
  return response.data;
};

export const updateWard = async (id, data) => {
  const response = await api.put(`/wards/${id}`, data);
  return response.data;
};

export const deleteWard = async (id) => {
  const response = await api.delete(`/wards/${id}`);
  return response.data;
};
