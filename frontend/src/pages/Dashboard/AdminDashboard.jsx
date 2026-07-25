import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import api from "@/lib/api/apiClient";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminTaskTable from "@/components/admin/AdminTaskTable";
import UsersTable from "@/components/admin/UsersTable";

function AdminDashboard() {


    const { data, isLoading, isError } = useQuery({
        queryKey: ["admin-dashboard"],
        queryFn: async () => {
            const response = await api.get("/admin/dashboard");
            return response.data;
        }
    });



    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader className="animate-spin" />
            </div>
        );
    }



    if (isError) {
        return (
            <div className="text-red-500 text-center mt-10">
                Error loading admin dashboard
            </div>
        );
    }



    return (
        <div className="min-h-screen bg-background p-6">
            <AdminHeader />


            <div className="text-3xl font-bold mb-6">
            </div>
              {/* <AdminTaskTable/> */}
            


            <div className="grid md:grid-cols-2 gap-6">


                <div className="border rounded-lg p-6 shadow-sm">

                    <h2 className="text-muted-foreground">
                        Total Users
                    </h2>

                    <p className="text-4xl font-bold mt-2">
                        {data?.data?.totalUsers}
                    </p>

                </div>



                <div className="border rounded-lg p-6 shadow-sm">

                    <h2 className="text-muted-foreground">
                        Total Tasks
                    </h2>

                    <p className="text-4xl font-bold mt-2">
                        {data?.data?.totalTasks}
                    </p>

                </div>
                <AdminTaskTable/>
                <UsersTable/>
                <AdminTaskTable/>


            </div>


        </div>
    );
}


export default AdminDashboard;