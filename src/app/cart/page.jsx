'use client'

import {decreasedCart, increasedCart, removetoCart } from '@/redux/reducers/cartReducers'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function AddToCart() {
  const cart = useSelector((state) => state.cart)
  const dispatche = useDispatch()
 // console.log(cart);
   function removeHndler(id){
  dispatche(removetoCart({ id }))

}
function removeitem(id){
    dispatche(increasedCart({id}))
}

function additem(id){
    dispatche(decreasedCart({id}))

}

  return (
    
    <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* CART ITEMS */}
      <div className="md:col-span-2 space-y-4">
        {cart?.data.map((data) => (
          <div
            key={data.id}
            className="flex items-center gap-4 bg-white shadow rounded-xl p-4"
          >
            <img
              src={data.thumbnail || '/recipe.jpg'}
              alt={data.title}
              className="w-24 h-24 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h2 className="text-lg font-semibold">{data.title}</h2>
              <p className="text-gray-500">₹{data.price}</p>

              <div className="flex items-center gap-3 mt-2">
                <button onClick={()=> removeitem(data.id)} className="px-3 py-1 border rounded">+</button>
                <span>{data.qty || 1}</span>
                <button onClick={()=> additem(data.id)} className="px-3 py-1 border rounded">-</button>
              </div>
            </div>

            
            <button onClick={() => removeHndler(data.id)} className="text-red-500 hover:underline"> Remove</button>

          </div>
        ))}
      </div>

      {/* ORDER SUMMARY */}
      <div className="bg-white shadow rounded-xl p-6 h-fit">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

        <div className="flex justify-between mb-2">
          <span>Total Items</span>
          <span>{cart.qty}</span>
        </div>

        {/* <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>₹998</span>
        </div> */}

        <div className="flex justify-between font-semibold text-lg border-t pt-3">
          <span>Total</span>
          <span>₹{cart.total_prices}</span>
        </div>

        <button className="w-full mt-4 bg-black text-white py-3 rounded-lg hover:bg-gray-800">
          Checkout
        </button>
      </div>

    </div>
  )
}
