// import express from 'express';
// import {protect} from '../middlewares/auth.js';
// import {authorize} from '../middlewares/authorize.js';

// const router=express.Router();

// router.get('/dashboard',protect,authorize('admin'),(req,res)=>{
//     res.json({message:`Welcome to the admin dashboard ${req.user.name} ${req.user.email}`});
// })

// export default router;




// import express from 'express';
// import { protect } from '../middlewares/auth.js';
//  import {authorize} from '../middlewares/authorize.js'
// import User from '../models/users.js';
// import Task from '../models/Task.js';

// const router = express.Router();


// // Admin dashboard
// router.get(
//     '/dashboard',
//     protect,
//     authorize('admin'),
//     (req,res)=>{
//         res.json({
//             message:`Welcome to the admin dashboard ${req.user.name} ${req.user.email}`
//         });
//     }
// );


// // Get all users
// router.get(
//     '/users',
//     protect,
//     authorize('admin'),
//     async(req,res)=>{

//         const users = await User.find()
//             .select('-password');

//         res.json({
//             users
//         });

//     }
// );


// // Get all tasks
// router.get(
//     '/tasks',
//     protect,
//     authorize('admin'),
//     async(req,res)=>{

//         const tasks = await Task.find()
//             .populate('user','name email');

//         res.json({
//             tasks
//         });

//     }
// );


// export default router;


import express from "express";
import { protect } from "../middlewares/auth.js";
import { authorize } from "../middlewares/authorize.js";

import {
    getAdminDashboard,
    getAllUsers,
    getAllTasks,
    toggleUserStatus
} from "../controllers/adminController.js";


const router = express.Router();



router.get(
    "/dashboard",
    protect,
    authorize("admin"),
    getAdminDashboard
);



router.get(
    "/users",
    protect,
    authorize("admin"),
    getAllUsers
);



router.put(
    "/users/:id/status",
    protect,
    authorize("admin"),
    toggleUserStatus
);



router.get(
    "/tasks",
    protect,
    authorize("admin"),
    getAllTasks
);



export default router;