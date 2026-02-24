"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

export default function RecipeDetailPage() {
  const { id } = useParams();  
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios.get(`https://dummyjson.com/recipes/${id}`) 
      .then(res => setRecipe(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!recipe) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{recipe.name}</h1>
      <img src={recipe.image} alt={recipe.name} className="w-full h-80 object-cover mb-4" />

      <div className="w-full h-58">
      <h1 className="text-2xl font-bold ">Ingredients:</h1>
      {
        recipe.ingredients.map((item ,index)=>{
         return (<ul>
          <li className="w-full text-base font-mono" >{index+1} {item}</li>
         </ul>)
        })
      }
      </div>

      <div className="w-full h-58 mt-8">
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



       <div className="flex flex-wrap gap-2 ">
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