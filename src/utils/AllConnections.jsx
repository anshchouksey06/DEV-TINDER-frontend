import { createSlice } from "@reduxjs/toolkit";

const AllConnections=createSlice({
    name:"connections",
    initialState:[],
    reducers:{
        addConnection:(state,action)=>{
           return action.payload;
        },
           removeConnection:(state,action)=>{
           return state.filter((user)=>user._id!==action.payload)
        }
    }
})


export const {addConnection,removeConnection}=AllConnections.actions;
export default AllConnections.reducer;