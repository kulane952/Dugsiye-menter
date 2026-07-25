import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '@/lib/api/apiClient'
import { Loader } from 'lucide-react'
import { Button } from "@/components/ui/button"


function UsersTable() {


    const queryClient = useQueryClient()



    const usersQuery = useQuery({

        queryKey:['admin-users'],

        queryFn: async()=>{

            const response = await api.get('/admin/users')

            return response.data

        }

    })




    const statusMutation = useMutation({

        mutationFn: async(userId)=>{

            const response = await api.put(
                `/admin/users/${userId}/status`
            )

            return response.data

        },


        onSuccess:()=>{

            queryClient.invalidateQueries({
                queryKey:['admin-users']
            })

        },


        onError:(error)=>{

            console.log(
                error.response?.data || error.message
            )

        }

    })





    if(usersQuery.isLoading){

        return (
            <Loader className="animate-spin"/>
        )

    }





    if(usersQuery.isError){

        return (
            <p className="text-red-500">
                Error loading users
            </p>
        )

    }





    const users = usersQuery.data?.users || []





    return (

        <div className="border rounded-lg p-4">


            <h2 className="text-xl font-semibold mb-4">
                Manage Users
            </h2>





            <div className="overflow-x-auto">


                <table className="w-full">


                    <thead>


                        <tr className="border-b">


                            <th className="text-left p-2">
                                Name
                            </th>


                            <th className="text-left p-2">
                                Email
                            </th>


                            <th className="text-left p-2">
                                Role
                            </th>


                            <th className="text-left p-2">
                                Status
                            </th>


                            <th className="text-left p-2">
                                Action
                            </th>


                        </tr>


                    </thead>





                    <tbody>


                    {
                        users.map((user)=>(


                            <tr 
                            key={user._id}
                            className="border-b"
                            >



                                <td className="p-2">
                                    {user.name}
                                </td>





                                <td className="p-2">
                                    {user.email}
                                </td>





                                <td className="p-2 capitalize">
                                    {user.role}
                                </td>





                                <td className="p-2">


                                    {
                                        user.isActive

                                        ?

                                        <span className="text-green-600 font-semibold">
                                            Active
                                        </span>

                                        :

                                        <span className="text-red-600 font-semibold">
                                            Blocked
                                        </span>
                                    }


                                </td>






                                <td className="p-2">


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
                                            )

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


                                </td>




                            </tr>


                        ))
                    }


                    </tbody>


                </table>


            </div>


        </div>

    )

}


export default UsersTable