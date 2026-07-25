import React, {useEffect} from "react";
import {Navigate, useLocation} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {Loader} from "lucide-react";

import api from "@/lib/api/apiClient";
import useAuthStore from "@/lib/store/authStore";


function ProdectedRoute({children}){


const {
    user,
    token,
    setAuth,
    clearAuth
}=useAuthStore();


const location = useLocation();



const {
    data,
    isLoading,
    isError,
    isSuccess

}=useQuery({

    queryKey:["current-user"],


    queryFn:async()=>{

        const res = await api.get("/auth/me");

        return res.data;

    },


    enabled:!!token,

    retry:false

});





useEffect(()=>{


    if(isSuccess && data){

        setAuth(data,token);

    }


},[isSuccess,data,token,setAuth]);






useEffect(()=>{


    if(isError){

        clearAuth();

    }


},[isError,clearAuth]);





if(!token){

    return (
        <Navigate 
        to="/login"
        replace
        />
    )

}



if(isLoading){

    return (

        <div className="flex h-screen items-center justify-center">

            <Loader className="animate-spin"/>

        </div>

    )

}



if(isError){

    return (

        <Navigate

        to="/login"

        state={{
            from:location.pathname
        }}

        replace

        />

    )

}



return children;


}


export default ProdectedRoute;