import axios from "axios";

const axiosInstance = axios.create({
	baseURL: "/api", // Use relative path to leverage Vite's proxy configuration
	withCredentials: true, // send cookies to the server
});

export default axiosInstance;
