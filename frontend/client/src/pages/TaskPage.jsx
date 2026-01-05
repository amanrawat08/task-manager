import Banner from "../component/Banner"
import TaskList from "../component/TaskList"
import TaskForm from "../component/TaskForm"
import { useEffect, useState } from "react"
import { useSelector , useDispatch} from "react-redux"
import { setEditTask } from "../features/taskSlice"
import { fetchTasks } from "../features/taskSlice"
function TaskPage() { 


    const tasks = useSelector(state=> state.tasks.list)
    const editTasks = useSelector(state=> state.tasks.editTask)
    const dispatch = useDispatch()
    const [isModel, SetisModel] = useState(false)
    
    const closeModel = () => {
        SetisModel(false)
    }
    const openModel = () => {
        SetisModel(true)
    }

    const startEditTask = (task) => {
        dispatch(setEditTask({...task})) 
        SetisModel(true)
    }

    useEffect(()=>{
        dispatch(fetchTasks())
    },[dispatch])

    return <div>
        <Banner />
        <TaskList openModel={openModel} tasks={tasks}   startEditTask={startEditTask} />
        {
            isModel && <TaskForm closeModel={closeModel}   editTask={editTasks} />
        }

    </div>
}

export default TaskPage