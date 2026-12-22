import { createSlice } from "@reduxjs/toolkit";


const requestslice=createSlice({
    name:"request",
    initialState:[],
    reducers:{
        allrequest:(state,action)=>{
             return action.payload;
        },
        removerequest:(state,action)=>{
          return state.filter((request)=>request._id!==action.payload)
        }
         
    }
})

export const {allrequest,removerequest}=requestslice.actions;
export default requestslice.reducer;
