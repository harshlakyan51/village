import api from "./api";

export const getDashboardAnalytics = async () => {
  const response = await api.get("/analytics/dashboard");
  return response.data;
};

export const getHouseholdAnalytics = async () => {
  const response = await api.get("/analytics/households");
  return response.data;
};

export const getMemberAnalytics = async () => {
  const response = await api.get("/analytics/members");
  return response.data;
};

export const getComplaintAnalytics = async () => {
  const response = await api.get("/analytics/complaints");
  return response.data;
};

export const getWardAnalytics = async () => {
  const response = await api.get("/analytics/wards");
  return response.data;
};
