import api from "./api";

export const getUnassignedMembers = async (wardId) => {
  const response = await api.get(`/members/unassigned/list?ward=${wardId}`);

  return response.data;
};
export const getMembers = () => {
  return api.get("/members");
};
export const createMember = (data) => {
  return api.post("/members", data);
};

export const updateMember = (id, data) => {
  return api.put(`/members/${id}`, data);
};

export const deleteMember = (id) => {
  return api.delete(`/members/${id}`);
};

export const getMembersByHousehold = async (householdId) => {
  const response = await api.get(`/members/household/${householdId}`);

  return response.data;
};

export const getMyFamily = async () => {
  const response = await api.get("/members/my-family");

  return response.data;
};
