import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import * as api from '../services/taskService';

export const  fetchTasks  = createAsyncThunk(
    "tasks/fetch",
    async ()=>{
        return await api.getTasks();
    }
)

export const addTask = createAsyncThunk(
    "tasks/add",
    async (task)=>{
        return await api.createTask(task)
    }
)

export const updateTask = createAsyncThunk(
    "tasks/update",
    async({id, task})=>{
        return await api.updateTask(id, task)
    }
)

export const deleteTask = createAsyncThunk(
    "tasks/delete",
    async (id) =>{
        await api.deleteTask(id);
        return id;
    }
)


const taskSlice = createSlice({
    name:"tasks",
    initialState:{
        list:[],
        editTask:null,
    },
    reducers:{
       
       setEditTask:(state,action)=>{
        state.editTask = action.payload
       },
       
       clearEdit : (state)=>{
            state.editTask = null;
       }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchTasks.fulfilled, (state,action)=>{
            state.list = action.payload;
        }).addCase(addTask.fulfilled, (state,action)=>{
            state.list.push(action.payload)
        }).addCase(updateTask.fulfilled, (state,action)=>{
            state.list = state.list.map(task=>task._id ===action.payload._id ? action.payload : task)
        }).addCase(deleteTask.fulfilled,(state,action)=>{
            state.list = state.list.filter(task => task._id !== action.payload)
        })
    }
})

export const { setEditTask,clearEdit} = taskSlice.actions;
export default taskSlice.reducer;