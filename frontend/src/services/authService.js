import API from "./api";

// User registration
export const registerUser = async (userData) => {
  const response = await API.post("register/", userData);
  return response.data;
};

// User login
export const loginUser = async (credentials) => {
  const response = await API.post("token/", credentials);
  return response.data;
};
