
"use client";
import { configureStore } from "@reduxjs/toolkit";
import recipieSlice from "../feartures/recipiesSlice";

const store=configureStore({
    reducer:{
        recipies:recipieSlice
    }

})

export default store;