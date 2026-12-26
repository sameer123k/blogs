import axios from 'axios';

// api complete routes handle here 

const baseURL =
    process.env.REACT_APP_liveVercelURL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL,
});

export default api;
