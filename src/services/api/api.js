import axios from "axios";
import { useAuthStore } from "../../stores/authStore";

let urlLocal = 'http://localhost:8000' 

const api = axios.create({
    baseURL: urlLocal,
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
    }
})

api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token
    console.log()
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export default api