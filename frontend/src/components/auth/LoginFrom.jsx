import React, { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

import { Input } from "../ui/input";
import { Button } from "../ui/button";

import { useNavigate } from "react-router-dom";
import useAuthStore from "@/lib/store/authStore";

import { useMutation } from "@tanstack/react-query";

import api from "@/lib/api/apiClient";
import { extractErrorMessages } from "@/util/errorUtils";


function LoginFrom() {


  const navigate = useNavigate();

  const { setAuth } = useAuthStore();



  const [formValues,setFormValues] = useState({

    email:"falas@gmail.com",
    password:"12345678"

  });



  const [error,setError] = useState(null);



  const handleInputChange = (e)=>{

    const {name,value} = e.target;


    setFormValues({

      ...formValues,

      [name]:value

    });

  };





  const loginMutation = useMutation({


    mutationFn: async(credentials)=>{

      const response = await api.post(
        "/auth/login",
        credentials
      );


      return response.data;

    },



    onSuccess:(data)=>{


      if(data.token){


        setAuth(
          data.user,
          data.token
        );



        if(data.user.role === "admin"){


          navigate("/admin");


        }else{


          navigate("/dashboard");


        }


      }


    },



    onError:(err)=>{


      console.log(err);


      setError(
        extractErrorMessages(err)
      );


    }



  });






  const handleSubmit=(e)=>{

    e.preventDefault();


    setError(null);



    if(!formValues.email || !formValues.password){


      setError("All fields are required");

      return;

    }



    loginMutation.mutate({

      email:formValues.email,

      password:formValues.password

    });


  };






  return (

    <Card className="w-full border-border">


      <CardHeader>


        <CardTitle className="text-xl text-center">

          Login Account

        </CardTitle>


        <CardDescription className="text-center">

          Enter your credentials to access your account

        </CardDescription>


      </CardHeader>





      <form onSubmit={handleSubmit}>


        <CardContent className="space-y-4">



          {
            error && (

              <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">

                {error}

              </div>

            )
          }





          <div className="space-y-2">


            <label className="text-sm font-medium">

              Email

            </label>



            <Input

              name="email"

              placeholder="email@email.com"

              value={formValues.email}

              onChange={handleInputChange}

              required

            />


          </div>






          <div className="space-y-2">


            <label className="text-sm font-medium">

              Password

            </label>



            <Input

              name="password"

              placeholder="********"

              type="password"

              value={formValues.password}

              onChange={handleInputChange}

              required

            />


          </div>






          <Button

            type="submit"

            className="w-full"

            disabled={loginMutation.isPending}

          >


            {
              loginMutation.isPending

              ? "Logging in..."

              : "Login Account"
            }


          </Button>




        </CardContent>





        <CardFooter className="flex justify-center">


          <p className="text-sm">


            Don't have an account?


            <span

              onClick={()=>navigate("/register")}

              className="text-primary ml-2 cursor-pointer hover:underline"

            >

              Sign Up

            </span>


          </p>


        </CardFooter>



      </form>



    </Card>

  );

}



export default LoginFrom;