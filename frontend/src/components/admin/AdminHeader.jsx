import React from "react";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, ShieldCheck } from "lucide-react";
import useAuthStore from "@/lib/store/authStore";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import {
    Avatar,
    AvatarFallback,
    AvatarImage
} from "@/components/ui/avatar";


function AdminHeader() {

    const { user, clearAuth } = useAuthStore();

    const navigate = useNavigate();

    const queryClient = useQueryClient();



    const handleLogout = () => {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );


        if(confirmLogout){

            clearAuth();

            queryClient.clear();

            navigate("/login", {
                replace:true
            });

        }

    }



    return (

        <header className="bg-card border-b shadow-sm">


            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">


                {/* Logo */}

                <div className="flex items-center gap-3">

                    <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-primary">

                        <ClipboardCheck 
                            className="text-primary-foreground"
                        />

                    </div>


                    <h1 className="text-xl font-bold">
                        Admin Dashboard
                    </h1>


                </div>





                {/* Admin Info */}

                <div className="flex items-center gap-4">


                    {/* Profile */}

                    <Avatar className="h-12 w-12">

                        <AvatarImage
                            src={user?.profile}
                            alt={user?.name}
                        />

                        <AvatarFallback>
                            {user?.name?.charAt(0) || "A"}
                        </AvatarFallback>

                    </Avatar>





                    <div className="text-right">


                        <div className="flex items-center justify-end gap-2">

                            <ShieldCheck className="h-4 w-4 text-green-600" />

                            <span className="text-sm font-semibold">
                                {user?.role || "admin"}
                            </span>

                        </div>



                        <p className="text-sm font-medium">
                            {user?.name || "Admin"}
                        </p>



                        <p className="text-xs text-muted-foreground">
                            {user?.email || ""}
                        </p>


                    </div>





                    <Button
                        variant="destructive"
                        onClick={handleLogout}
                    >

                        Logout

                    </Button>


                </div>


            </div>


        </header>

    )

}


export default AdminHeader;