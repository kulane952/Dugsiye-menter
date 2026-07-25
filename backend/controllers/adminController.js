import User from "../models/users.js";
import Task from "../models/Task.js";



// Admin dashboard data
export const getAdminDashboard = async (req, res) => {
    try {

        const users = await User.countDocuments();
        const tasks = await Task.countDocuments();

        res.json({
            success: true,
            data: {
                totalUsers: users,
                totalTasks: tasks
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};




// Get all users
// export const getAllUsers = async (req, res) => {
//     try {

//         const users = await User.find()
//             .select("-password");


//         res.json({
//             success: true,
//             users
//         });


//     } catch (error) {

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });

//     }
// };

export const getAllUsers = async (req, res) => {

    try {

        const users = await User.find()
            .select("-password");


        res.json({
            success: true,
            users
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};




// Get all tasks
// export const getAllTasks = async (req, res) => {
//     try {

//         const tasks = await Task.find()
//             .populate("user", "name email");


//         res.json({
//             success: true,
//             tasks
//         });


//     } catch (error) {

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });

//     }
// };

export const getAllTasks = async (req, res) => {
    try {

        const tasks = await Task.find()
            .populate("createdBy", "name email");


        res.json({
            success:true,
            tasks
        });


    } catch(error) {

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};


//isActive
export const toggleUserStatus = async(req,res)=>{

    try{

        const user = await User.findById(req.params.id);

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }


        user.isActive = !user.isActive;

        await user.save();


        res.json({
            success:true,
            message:"User status updated",
            user:{
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                isActive:user.isActive
            }
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};