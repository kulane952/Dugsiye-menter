import axios from "axios";


// const API_URL = "http://localhost:3000/api";
const API_URL = "https://dugsiye-menter.onrender.com/api";


const api = axios.create({

    baseURL: API_URL,

    headers: {
        "Content-Type": "application/json",
    },

});



// Add token automatically

api.interceptors.request.use(

    (config)=>{


        const storage = localStorage.getItem("auth-storage");


        if(storage){

            const parsed = JSON.parse(storage);


            const token = parsed?.state?.token;


            if(token){

                config.headers.Authorization = `Bearer ${token}`;

            }

        }


        return config;

    },


    (error)=>{

        return Promise.reject(error);

    }

);



export default api;