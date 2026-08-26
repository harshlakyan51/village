const TOKEN_KEY = "village_token";
const ROLE_KEY = "village_role";
const USER_KEY = "village_user";

// Token
export const saveToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

// Role
export const saveRole = (role) => {
  localStorage.setItem(ROLE_KEY, role);
};

export const getRole = () => {
  return localStorage.getItem(ROLE_KEY);
};

export const removeRole = () => {
  localStorage.removeItem(ROLE_KEY);
};

// User
export const saveUser = (user) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const removeUser = () => {
  localStorage.removeItem(USER_KEY);
};

// Logout
export const clearAuth = () => {
  removeToken();
  removeRole();
  removeUser();
};

// Authentication
export const isAuthenticated = () => {
  return !!getToken();
};
