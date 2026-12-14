
import axios from "axios";

const api = axios.create({
    baseURL: "https://mk-clouddd-production.up.railway.app"
});

export default api;

