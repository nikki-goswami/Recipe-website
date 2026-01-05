import { getRecipe } from '@/api-call/recipeApi'
import React from 'react'
import RecipeCard from '@/component/RecipeCard';
export default async function recipePage() {
    const recipes= await getRecipe();
  return (
    <div className='max-w-7xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4'>
        {
                  recipes.map((d,index)=>{
                    return <RecipeCard key={d.id} thumbnail={d.image} title={d.name} price={499} id={d.id}/>
        
                  })
                }
    </div>
  )
}
