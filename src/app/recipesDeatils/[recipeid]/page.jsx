


import React from "react";
import { getRecipeById } from "@/api-call/recipeApi";

// const recipes = [
//   {
//     id: 1,
//     name: "Classic Margherita Pizza",
//     image: "https://cdn.dummyjson.com/recipe-images/1.webp",
//     difficulty: "Easy",
//     cuisine: "Italian",
//     rating: 4.6,
//     caloriesPerServing: 300,
//     prepTimeMinutes: 20,
//     cookTimeMinutes: 15,
//     mealType: ["Dinner"],
//   },
 
// ];

export default async function recipedetails({params}) {
   // ye recipeid  recipedetails ke and sequre bracts likha huaa recipeid h jo dynamic rounting ke liye aaya h jo diecet params return krta h
 // console.log(params)
 const reslovePromess= await params
  const recipes =  await getRecipeById(reslovePromess.recipeid)
  //console.log(recipes)
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10 mx-auto">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-center mb-10">
        🍽️ Delicious Recipes
      </h1>

      {/* Recipe Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div
            key={recipes.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* Image */}
            <img
              src={recipes.image}
              alt={recipes.name}
              className="w-full h-44 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">
                {recipes.name}
              </h2>

              <div className="flex flex-wrap gap-2 text-sm mb-3">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                  {recipes.difficulty}
                </span>
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {recipes.cuisine}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-3">
                ⏱ Prep: {recipes.prepTimeMinutes} min | Cook:{" "}
                {recipes.cookTimeMinutes} min
              </p>

              <div className="flex justify-between items-center mb-4">
                <span className="text-yellow-500 font-medium">
                  ⭐ {recipes.rating}
                </span>
                <span className="text-gray-700 text-sm">
                  🔥 {recipes.caloriesPerServing} kcal
                </span>
              </div>

              {/* Button */}
              <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
                View Recipe
              </button>
            </div>
          </div>
      </div>
    </div>
  );
}
