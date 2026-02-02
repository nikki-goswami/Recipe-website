'use client'
import React from 'react';
import { useDispatch } from 'react-redux';
import { addtoCartid } from '@/redux/reducers/cartReducers';
//  cartbtn ke andr id  recipeCard ke andr cartbtn ke and props bheja gya h jo cart btn mein aaya h
export default function Cartbtn({id,price,title,thumbnail}) {
  const dispatcher= useDispatch();
    function addtoCart(){
       // console.log(id,"item add in card")
       dispatcher(addtoCartid({id,price,title,thumbnail,qty:1}))
       

    }
  return (
    <>
      {/* Button */}
      <button onClick={()=>addtoCart()} className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition">
        Add to Cart
      </button>
    </>
  );
}
