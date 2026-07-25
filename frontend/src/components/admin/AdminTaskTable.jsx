import React from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api/apiClient";
import { Loader } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


function AdminTaskTable(){

    const {data, isLoading, isError} = useQuery({

        queryKey:["admin-tasks"],

        queryFn: async()=>{

            const response = await api.get("/admin/tasks");

            return response.data;

        }

    });



    if(isLoading){

        return (
            <div className="flex justify-center p-10">
                <Loader className="animate-spin"/>
            </div>
        )

    }



    if(isError){

        return (
            <p className="text-red-500">
                Error loading tasks
            </p>
        )

    }



    const tasks = data?.tasks || [];



    return (

        <Card>


            <CardHeader>

                <CardTitle>
                    All Tasks
                </CardTitle>

            </CardHeader>



            <CardContent>


                <Table>


                    <TableHeader>

                        <TableRow>

                            <TableHead>
                                Title
                            </TableHead>


                            <TableHead>
                                Status
                            </TableHead>


                            <TableHead>
                                User
                            </TableHead>


                            <TableHead>
                                Email
                            </TableHead>


                        </TableRow>


                    </TableHeader>



                    <TableBody>


                    {
                        tasks.map((task)=>(

                            <TableRow key={task._id}>


                                <TableCell>
                                    {task.title}
                                </TableCell>


                                <TableCell>
                                    {task.status}
                                </TableCell>


                                <TableCell>
                                    {task.createdBy?.name || "Unknown"}
                                </TableCell>


                                <TableCell>
                                    {task.createdBy?.email || "No email"}
                                </TableCell>


                            </TableRow>

                        ))
                    }


                    </TableBody>


                </Table>


            </CardContent>


        </Card>

    )

}


export default AdminTaskTable;