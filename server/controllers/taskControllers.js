
const tasks = require('../models/Task.js')

const getTasks = async(req,res)=>{
    try{
        const allTasks = await tasks.find();
        res.status(200).json(
            allTasks
        )
    }catch(err){
        res.status(404).json({
            status:"Fail",
            err: err.message
        })
    }
}

//create a task
const createTasks = async(req,res)=>{
    
    try{
        if(!req.body) {
              res.status(400).json({
              status:"Fail",
            err: "Insufficient Data"
        })
        return
        }
        const {title, priority, discription} = req.body;
        const newTask = await tasks.create({
      title,
      priority,
      discription
    }); 
    res.status(201).json(
             newTask
        )
    }catch(err){
        res.status(404).json({
            status:"Fail",
            err: err.message
        })
    }
}

//update a task
const updateTask = async(req,res)=>{
    try{
        const {id} = req.params;
        const updatedTasks = await tasks.findByIdAndUpdate(id, req.body,{ new: true, runValidators: true });
        if (!updatedTasks) {
            return res.status(404).json({
                status: "Fail",
                message: "Task not found"
            });
        }

    res.status(201).json(updatedTasks);
    }catch(err){
         res.status(500).json({
      status: "Fail",
      error: err.message
    });
    }
}
//delete a task
const deleteTask = async(req,res)=>{ 
    try{
        const {id} = req.params;
        const delTasks = await tasks.findByIdAndDelete(id);
        if (!delTasks) {
            return res.status(400).json({
                status: "Fail",
                message: "Task not found"
            });
        }

    res.status(200).json({
      status: "Success",
      data: delTasks
    });
    }catch(err){
         res.status(500).json({
      status: "Fail",
      error: err.message
    });
    }
}

module.exports = {getTasks, updateTask,createTasks,deleteTask}