import axios from "axios";

const api = axios.create({
    baseURL: "http://172.19.0.49/pizzariateste/api/v1",
    timeout: 100000, //tempo máximo de 10s
})

export default api

//utilize em baseURL

//http://172.19.0.49/pizzariateste/api/v1 -> api do professor "só funciona na escola"

//http://localhost:00000/endereço_da_sua_api -> sua api respondendo na porta 8080 "Rodar seu back-end local"