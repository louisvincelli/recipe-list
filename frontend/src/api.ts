import axios, { type AxiosInstance } from 'axios';

// Create an instance of axios with the base URL. If you want to change endpoint from 
// /fruits change here and entire backend will do it in different places
const api : AxiosInstance = axios.create({
    baseURL: "http://localhost:8000"
});

// Export the Axios instance
export default api;