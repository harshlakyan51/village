import api from "./api";

export const login = async (loginRole, formData) => {
  let endpoint = "";
  let payload = {};

  if (loginRole === "ADMIN") {
    endpoint = "/auth/admin/login";

    payload = {
      email: formData.identifier,
      password: formData.password,
    };
  } else {
    endpoint = "/auth/member/login";

    payload = {
      contactNumber: formData.identifier,
      password: formData.password,
    };
  }

  const response = await api.post(endpoint, payload);

  return response.data;
};
