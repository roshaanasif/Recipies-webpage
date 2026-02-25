
"use client";

import Navbar from "./components/Navbar"
import Footer from "./components/footer"
import gettingRecipie from "./feartures/recipiesThunk";
import RecipieCard from "./components/ui/recipieCard"
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";


function createSlug(title){
  return title.toLowerCase().replace(/\s+/g,"-")
}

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
            id={item.id}      
            title={item.name} 
            slug={`${item.id}-${createSlug(item.name)}`}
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
