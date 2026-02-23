"use client";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const gettingRecipie=createAsyncThunk(

    "gettingRecipie",

    async(_,thunkApi)=>{
       try{
           const response =await axios.get("https://dummyjson.com/recipes");
           return response.data.recipes;
       }catch (error) {
      const message =
        error.response?.data?.message || error.message || "Failed to fetch API";
      return thunkApi.rejectWithValue(message);

    }
}


)

export default gettingRecipie;