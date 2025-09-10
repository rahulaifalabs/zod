import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const registerUser = (data: { name: string; email: string; password: string }) => {
  return axios.post(`${API_URL}/signup`, data);
};

export const signInUser = (data: { email: string; password: string }) => {
  return axios.post(`${API_URL}/signin`, data);
};
