
"use client";

import Navbar from "./components/Navbar"
import Footer from "./components/footer"
import Link from "next/link";
import gettingRecipie from "./feartures/recipiesThunk";
import RecipieCard from "./components/ui/recipieCard"
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

export default function Main() {

 const {data,loading,error} =useSelector((state)=> state.recipies);
 const dispatch=useDispatch();


 useEffect(()=>{
   dispatch(gettingRecipie())
 },[dispatch])

// if (loading) return <h3 className="text-amber-400 text-3xl flex justify-center mt-80 items-center font-bold text-center">Loading recepies...</h3>;

 if (error) return <h3 style={{ color: "red" }}>Error: {error}</h3>;
 
  return (
    <>
    <Navbar />
    <div className="flex flex-wrap gap-6 p-6 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     
     <span className="w-full p-8 font-semibold text-amber-500 text-center text-3xl"> {loading ? "Loading Recipes..." : "Recipes"}</span>
     
     {data.map((item) => (
          <RecipieCard
            key={item.id}      
            title={item.name} 
            id={item.id}
            image={item.image}
            difficulty={item.difficulty}
            prep={item.prepTimeMinutes}
          />
        ))}
    </div>
    <Footer />
    </>
  );
}
