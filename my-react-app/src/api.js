import axios from "axios";
//for development
// const api = axios.create({
//   baseURL: "http://localhost:8000",
// });
//for production
const api = axios.create({
  baseURL: "https://pokemon-gallery-backend.onrender.com",
});

export default api;
