import axios from "axios";

const api = "http://localhost:8080/api/posts";

export const getPosts = () => axios.get(api);
export const getPostById = (id) => axios.get(`${api}/${id}`);
export const createPost = (data) => axios.post(api, data);
export const updatePost = (id, data) => axios.put(`${api}/${id}`, data);
export const deletePost = (id) => axios.delete(`${api}/${id}`);