import Task from "../models/Task.js"



export const createTask=async(req,res,next)=>{
    try {
        const task=await Task.create({...req.body,createdBy:req.user._id});
        res.status(201).json(task);
    } catch (error) {
        next(error)
    }
};

export const getMyTasks=async(req,res,next)=>{
    try {
        const tasks =await Task.find({createdBy:req.user._id});
        res.json(tasks)
    } catch (error) {
        next(error)
    }
}


//upade tasks

export const updateTask=async(req,res,next)=>{
    try {
        const task =await Task.findByIdAndUpdate(
            {_id: req.params.id, createdBy:req.user._id},
            req.body,
            {new:true}
        );
        if(!task) return res.status(404).json({message:'Task not found'});
        // res.json(task)
        res.json({message:'Task Upadete sucsessfull'})
    } catch (error) {
        next(error)
    }
}

///delet Task

export const deleteTask=async(req,res,next)=>{
    try {
        const task =await Task.findOneAndDelete({
            _id:req.params.id,
            createdBy:req.user._id
        });
        if(!task)return res.status(404).json({
            message:'Task not found'
        })
        res.json({message:'Task deleted'})
    } catch (error) {
        next(error)
    }
}