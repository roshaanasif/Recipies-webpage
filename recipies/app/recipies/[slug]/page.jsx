"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";


export default function RecipeDetailPage() {
  // const { id } = useParams();  
  
  const { slug } = useParams();  

  console.log("id "+slug);
  const  id  = slug.split("-")[0];
  const [recipe, setRecipe] = useState(null);

  // routing by id
  
  // useEffect(() => {
  //   axios.get(`https://dummyjson.com/recipes/${id}`) 
  //     .then(res => setRecipe(res.data))
  //     .catch(err => console.error(err));
  // }, [id]);

  // routing by slug

  useEffect(() => {
    axios.get(`https://dummyjson.com/recipes/${id}`) 
      .then(res => setRecipe(res.data))
      .catch(err => console.error(err));
  }, [id]);

 if (!recipe) {
  return (
    <h3 className="text-amber-400 text-3xl flex justify-center mt-80 font-bold">
      Loading Recipe...
    </h3>
  );
}

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{recipe.name}</h1>
      <img src={recipe.image} alt={recipe.name} className="w-full h-80 object-cover mb-4" />

      <div className="w-full">
      <h1 className="text-2xl font-bold ">Ingredients:</h1>
      {
        recipe.ingredients.map((item ,index)=>{
         return (<ul>
          <li className="w-full text-base font-mono" >{index+1} {item}</li>
         </ul>)
        })
      }
      </div>

      <div className="w-full mt-8">
      <h1 className="text-2xl font-bold ">Instructions:</h1>

      {
        recipe.instructions.map((item,index)=>{
          return(
         <ul>
          <li className="w-full text-base font-mono text-black" >{index+1} {item}</li>
         </ul>

          )
        })
      }

      </div>





       <div className="flex flex-wrap mt-5 gap-2 ">
         <h1 className="text-2xl font-bold ">Tags:</h1>
        {recipe.tags.map((item) => (
          <span
            className="bg-green-100 text-green-700 px-4 py-1 flex justify-center items-center text-xs rounded-full"
          >
            {item}
          </span>
        ))}
      </div>

    </div>
  );
}