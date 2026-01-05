import { useDispatch } from "react-redux";
import { deleteTask } from "../features/taskSlice";


export default function TaskList({ openModel, tasks,startEditTask}) {
   const dispatch = useDispatch()
  const deleteHandler = (id)=>{
     dispatch(deleteTask(id))
  }
  return (
    <div>
      <div className="container-xl">
        <div className="front-div d-flex justify-content-between">
          <h3>Tasks</h3>
          <button className="text-white" onClick={openModel}>
            + Add task
          </button>
        </div>
        <div className="task-list-data">
          <ul className="p-0">
            {tasks.map((e,index) => {
              return <li className="p-2 border rounded bg-info-subtle p-3 d-flex justify-content-between align-items-center my-3 task-item" key={e._id}>
                <div>
                   <span><b>{index+1})</b> &nbsp;</span>
                  <span>{e.title}</span> &nbsp;
                  <span>({e.priority} Priority)</span>
                </div>
                <span>{e.date}</span>
                <div>
                  <span onClick={()=>startEditTask(e)}>Edit</span> &nbsp; &nbsp;
                   <span onClick={()=>deleteHandler(e._id)}>Delete</span>

                </div>
              </li>;
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
