import api from "./axios";

export const creatPost = async (formData) => {
  const result = await api.post("/create", formData);
  return result.data;
};

export const getPosts = async () => {
  const result = await api.get("/get");
  return result.data;
};
