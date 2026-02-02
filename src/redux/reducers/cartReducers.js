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
      //console.log(payload)
      current_state.data.push(payload)
      current_state.qty=current_state.qty + payload.qty;
      current_state.total_prices=current_state.total_prices + payload.price;

    },
    removetoCart:(current_state)=>{

    }


   
  },
})

// Action creators are generated for each case reducer function
export const {addtoCartid,removetoCart} = cartSlice.actions

export default cartSlice.reducer