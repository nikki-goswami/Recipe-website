import { getRecipe } from '@/api-call/recipeApi'
import RecipeCard from '@/component/RecipeCard'
import React from 'react'

export default async function pageone() {
  const recipesData= await getRecipe()
  //console.log(recipesData)
  const topRecipes= recipesData.slice(0,4)
  const trendingRecipe= recipesData.slice(5,9)
  const featureRecipe= recipesData.slice(10,14)
  return (
    <div className='max-w-7xl mx-auto p-4  '>
      <div className=''>
        <h2 className='text-2xl font-bold'>Top Recipes</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4'>

          {
            topRecipes.map((d,index)=>{
              return <RecipeCard key={d.id}  thumbnail={d.image} title={d.name} price={499} id={d.id}/>

            })
          }


        </div>
      </div>
      <div className=''>
        <h2 className='text-2xl font-bold py-2 my-2'>Trending Recipes</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4'>

          {
            trendingRecipe.map((d,index)=>{
              return <RecipeCard key={d.id}  thumbnail={d.image} title={d.name} price={499} id={d.id}/>

            })
          }



        </div>
      </div>
      <div className=''>
        <h2 className='text-2xl font-bold'>Featured Recipes</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4'>
          {
            featureRecipe.map((d,index)=>{
              return <RecipeCard key={d.id}  thumbnail={d.image} title={d.name} price={499} id={d.id}/>

            })
          }



        </div>
      </div>
    </div>
  )
}
