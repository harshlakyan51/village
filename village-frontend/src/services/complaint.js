import api from "./api";

export const getComplaintById = async (id) => {
  const response = await api.get(`/complaints/${id}`);
  return response.data;
};

export const getComplaints = async () => {
  const response = await api.get("/complaints");
  return response.data;
};

export const createComplaint = async (data) => {
  const response = await api.post("/complaints", data);
  return response.data;
};

export const updateComplaintStatus = async (id, status) => {
  const response = await api.patch(`/complaints/${id}/status`, { status });

  return response.data;
};

export const deleteComplaint = async (id) => {
  const response = await api.delete(`/complaints/${id}`);

  return response.data;
};
