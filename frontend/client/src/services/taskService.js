
// Service Layer in React
const BASE_URL = "http://localhost:5000/api/tasks";

//get all tasks
export const getTasks = () => fetch(BASE_URL).then((res) => res.json());

//create tasks
export const createTask = (task) => {
  console.log(task)
  return fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
    
  }).then(res=>res.json())
}
//update tasks
export const updateTask = (id, task) =>
  fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(task),
  }).then((res) => res.json());

//delete tasks
export const deleteTask = (id) =>
  fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  }).then((res) => res.json());


//This file acts as the Data Access Layer. Components never directly call APIs.