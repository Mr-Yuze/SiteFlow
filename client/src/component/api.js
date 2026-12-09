import axios from "axios"

const API = axios.create({
    baseURL:"https://site-flow-g6mw.vercel.app"
})

export default API