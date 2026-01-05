'use client'
import React from 'react';
//  cartbtn ke andr id  recipeCard ke andr cartbtn ke and props bheja gya h jo cart btn mein aaya h
export default function Cartbtn({id}) {
    function addtoCart(id){
       // console.log(id,"item add in card")
    }
  return (
    <>
      {/* Button */}
      <button onClick={()=>addtoCart(id)} className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition">
        Add to Cart
      </button>
    </>
  );
}
