import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-0c696010.up.railway.app"
});

export default api;
