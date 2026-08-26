import api from "./api";

export const getHouseholds = async () => {
  const response = await api.get("/households");
  return response.data;
};
export const createHousehold = async (data) => {
  const response = await api.post("/households", data);
  return response.data;
};

export const deleteHousehold = (id) => {
  return api.delete(`/households/${id}`);
};

export const updateHousehold = (id, data) => {
  return api.put(`/households/${id}`, data);
};

export const getHouseholdById = async (id) => {
  const response = await api.get(`/households/${id}`);
  return response.data;
};

export const getMyHousehold = async () => {
  const response = await api.get("/households/my");

  return response.data;
};
