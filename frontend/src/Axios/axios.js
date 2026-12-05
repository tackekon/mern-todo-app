import axios from "axios"
const instance = axios.create({
    //baseURL:"http://localhost:8001/api"
    baseURL: "/api"
})
export default instance