import React, { useState } from "react";
import api from "@/lib/api/apiClient";
import useAuthStore from "@/lib/store/authStore";
import { Button } from "@/components/ui/button";

function ProfileUpload() {

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const { user, token, setAuth } = useAuthStore();


    const handleUpload = async () => {

        if (!image) {
            alert("Select image first");
            return;
        }


        const formData = new FormData();

        formData.append("profileImage", image);


        try {

            setLoading(true);


            const response = await api.post(
                "/upload",
                formData,
                {
                    headers:{
                        "Content-Type":"multipart/form-data"
                    }
                }
            );


            // update zustand user
            if(response.data.user){

                setAuth(
                    response.data.user,
                    token
                );

            }


            alert("Profile image uploaded");

        } catch(error){

            console.log(error.response?.data || error.message);

        } finally {

            setLoading(false);

        }

    };


    return (
        <div className="space-y-4">

            <img
                src={
                    user?.profileImage ||
                    "https://ui-avatars.com/api/?name="+user?.name
                }
                alt="profile"
                className="w-24 h-24 rounded-full object-cover"
            />


            <input
                type="file"
                accept="image/*"
                onChange={(e)=>setImage(e.target.files[0])}
            />


            <Button
                onClick={handleUpload}
                disabled={loading}
            >
                {loading ? "Uploading..." : "Upload Image"}
            </Button>


        </div>
    );
}


export default ProfileUpload;