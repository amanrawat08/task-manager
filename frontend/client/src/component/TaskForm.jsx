import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { clearEdit , updateTask, addTask} from "../features/taskSlice";
export default function TaskForm({ closeModel ,editTask}) {
  const dispatch = useDispatch()
    const [taskName, setTaskName] = useState("");
    const [taskPriority, setTaskPriority] = useState("");  
      
    const submitTask = ()=>{
        if(!taskName || !taskPriority) return; 
        
        const newTask = { 
            title: taskName,
            priority: taskPriority,
            date: new Date().toLocaleString()
        }

        if(editTask){
            dispatch(updateTask({
              id: editTask._id, 
              task:newTask}))
        

            dispatch(clearEdit())
        }else{
          dispatch(addTask(newTask))
        }
        closeModel()
    }

    useEffect(()=>{
      if(editTask){  
        setTaskName(editTask.title)
        setTaskPriority(editTask.priority)
      }else{
         setTaskName("");
        setTaskPriority("")
      }
    },[editTask])
     
  return (
    <div className="outer-form">
      <div className="form-part position-relative">
        <div
          className="cutBtn position-absolute top-0 right-0"
          onClick={()=>{
            dispatch(clearEdit())
            closeModel();
          }}
        >
          X
        </div>
        <h2 className="text-center mb-4 w-100">Add Your Tasks</h2>
        <div className=" d-flex align-items-center justify-content-between gap-5">
          <div className="flex-grow-1">
            <input
              type="text" 
              value={taskName}
              onChange={(e)=>{setTaskName(e.target.value)}} 
              className="input-task"
            />
          </div>
          <div className="flex-grow-1">
            <select name="priority" id=""   value={taskPriority}  onChange={(e)=>setTaskPriority(e.target.value)} className="w-100">
             <option value="">Select Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div className="invisible">
              
          </div>
          <button className="text-white" onClick={submitTask} >{editTask ?"Update":"Submit"}</button>
        </div>
      </div>
    </div>
  );
}
