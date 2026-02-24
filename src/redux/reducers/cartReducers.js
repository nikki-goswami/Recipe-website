import { createSlice } from '@reduxjs/toolkit'



export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    data: [],
    qty:0,
    total_prices:0
    
  },
  reducers: {
      addtoCartid:(current_state,{payload})=>{
  const existItem = current_state.data.find(
    (item)=> item.id === payload.id
  )

  if(existItem){
    existItem.qty += 1
  } else {
    current_state.data.push({...payload, qty:1})
  }

  current_state.qty += 1
  current_state.total_prices += payload.price


    },




    removetoCart:(current_state,{payload})=>{
      // “jis item ki id payload se match NA kare — usko rakh lo”
      //Match karne wala automatically bahar ho jaata hai
 const exitsItm = current_state.data.find(
    (item)=> item.id === payload.id
  )

  if(exitsItm){
    current_state.qty -= exitsItm.qty
    current_state.total_prices -= exitsItm.qty * exitsItm.price
  }

  current_state.data = current_state.data.filter(
    (item)=>item.id !== payload.id
  )

      

    },
    increasedCart:(current_state,{payload})=>{
     const exitsItm= current_state.data.find(
    (item)=>item.id === payload.id
  )

  if(exitsItm){
    exitsItm.qty += 1
    current_state.qty += 1
    current_state.total_prices += exitsItm.price
  }

    },
    decreasedCart:(current_state,{payload})=>{
       const exitsItm= current_state.data.find(
    (item)=>item.id === payload.id
  )

  if(exitsItm){
    exitsItm.qty -= 1
    current_state.qty -= 1
    current_state.total_prices -= exitsItm.price

    if(exitsItm.qty === 0){
      current_state.data = current_state.data.filter(
        (item)=> item.id !== payload.id
      )
    }
  }

    }




   
  },
})

// Action creators are generated for each case reducer function
export const {addtoCartid,removetoCart,increasedCart,decreasedCart} = cartSlice.actions

export default cartSlice.reducer







