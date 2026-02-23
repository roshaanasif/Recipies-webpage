"use client";
import { createSlice } from "@reduxjs/toolkit";
import gettingRecipie from "./recipiesThunk"

const recipieSlice=createSlice({
  
    name:"recipies",

    initialState:{
        data:[],
        loading:false,
        error:null
    },

    extraReducers:(builder)=>
        builder
    .addCase(gettingRecipie.pending,(state)=>{
        state.loading=true;
    })
    .addCase(gettingRecipie.fulfilled,(state,action)=>{
        state.loading=false;
        state.data=action.payload;
    })
    .addCase(gettingRecipie.rejected,(state,action)=>{
           state.loading=false;
        state.error=action.payload;
    })



   

})

export default recipieSlice.reducer;