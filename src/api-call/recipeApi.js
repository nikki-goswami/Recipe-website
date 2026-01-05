async function getRecipe(){
    const response= await fetch("https://dummyjson.com/recipes")
    const data= await response.json()
    if(data){
        return data.recipes

    }
    else{
        return []
    }
}

async function getRecipeById(id){
    const response= await fetch(`https://dummyjson.com/recipes/${id}`)
    const data= await response.json()
    // if(data){
    //     return data.recipes

    // }
    // else{
    //     return []
    // }
    return data
}

export {getRecipe,getRecipeById}