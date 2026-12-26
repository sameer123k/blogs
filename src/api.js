import axios from 'axios';

// api complete routes handle here 

const api = axios.create({
    baseURL: process.env.REACT_APP_liveVercelURL && 'http://localhost:5000/api'
});

export default api;
