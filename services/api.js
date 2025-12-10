import axios from "axios";

const API = axios.create({
  baseURL: "http:// 192.168.100.19:5000/api", // Android Emulator
  // baseURL: "http://localhost:5000/api", // Web
});

export default API;
