import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api/apiClient";
import { Loader } from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";


function AdminUsers() {

    const queryClient = useQueryClient();



    const usersQuery = useQuery({

        queryKey:["admin-users"],

        queryFn: async()=>{

            const response = await api.get("/admin/users");

            return response.data;

        }

    });



    // Block / Unblock User
    const statusMutation = useMutation({

        mutationFn: async(userId)=>{

            console.log("Updating user:", userId);


            const response = await api.put(
                `/admin/users/${userId}/status`
            );


            return response.data;

        },


        onSuccess:(data)=>{

            console.log("Updated:", data);


            alert("User status updated successfully");


            queryClient.invalidateQueries({
                queryKey:["admin-users"]
            });

        },


        onError:(error)=>{

            console.log(
                "Status update error:",
                error.response?.data || error.message
            );


            alert(
                error.response?.data?.message ||
                "Failed to update user"
            );

        }

    });




    if(usersQuery.isLoading){

        return (
            <div className="flex justify-center p-10">
                <Loader className="animate-spin"/>
            </div>
        );

    }



    if(usersQuery.isError){

        return (
            <p className="text-red-500 text-center mt-10">
                Error loading users
            </p>
        );

    }



    const users = usersQuery.data?.users || [];




    return (

        <Card className="w-full">

            <CardHeader>
                <CardTitle>
                    Manage Users
                </CardTitle>
            </CardHeader>



            <CardContent>

                <Table>

                    <TableHeader>

                        <TableRow>

                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Action</TableHead>

                        </TableRow>

                    </TableHeader>



                    <TableBody>


                    {
                        users.map((user)=>(

                            <TableRow key={user._id}>


                                <TableCell>
                                    {user.name}
                                </TableCell>



                                <TableCell>
                                    {user.email}
                                </TableCell>



                                <TableCell>
                                    <span className="capitalize">
                                        {user.role}
                                    </span>
                                </TableCell>




                                <TableCell>

                                    {
                                        user.isActive ?

                                        <span className="text-green-600 font-medium">
                                            Active
                                        </span>

                                        :

                                        <span className="text-red-600 font-medium">
                                            Blocked
                                        </span>
                                    }

                                </TableCell>




                                <TableCell>

                                    <Button

                                        disabled={statusMutation.isPending}

                                        variant={
                                            user.isActive
                                            ?
                                            "destructive"
                                            :
                                            "default"
                                        }


                                        onClick={()=>{

                                            statusMutation.mutate(
                                                user._id
                                            );

                                        }}

                                    >

                                        {
                                            user.isActive
                                            ?
                                            "Block"
                                            :
                                            "Unblock"
                                        }

                                    </Button>


                                </TableCell>



                            </TableRow>

                        ))
                    }


                    </TableBody>


                </Table>


            </CardContent>


        </Card>

    );

}


export default AdminUsers;