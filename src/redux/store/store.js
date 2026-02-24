import { configureStore } from '@reduxjs/toolkit' 
// Redux Toolkit ka function jo store banata hai

import cartReducer from '../reducers/cartReducers'
// Yeh tumhara cart slice ka reducer hai


// 🔹 1️⃣ Function jo localStorage se cart load karega
const loadCartFromStorage = () => {
  try {

    const serializedState = localStorage.getItem("cart")
    // Browser ke localStorage se "cart" naam ka data nikaal rahe hain
    // Yeh string format me milega

    if (serializedState === null) return undefined
    // Agar localStorage me kuch nahi mila
    // To undefined return kar do
    // Is case me Redux apna default initialState use karega

    return {
      cart: JSON.parse(serializedState)
    }
    // Agar data mila
    // To string ko object me convert karo
    // Aur Redux ko bolo — isko cart state bana do

  } catch (error) {
    return undefined
    // Agar parsing me error aaye
    // App crash na ho isliye undefined return kar diya
  }
}


// 🔹 2️⃣ Store create kar rahe hain
const store = configureStore({

  reducer: {
    cart: cartReducer
    // State me ek key hogi "cart"
    // Jisko cartReducer handle karega
  },

  preloadedState: loadCartFromStorage()
  // App start hote hi yeh function chalega
  // Agar localStorage me cart hai to usse Redux start hoga
  // Agar nahi hai to reducer ka default initialState chalega

})


// 🔹 3️⃣ Store me subscribe lagaya
store.subscribe(() => {

  try {

    const state = store.getState()
    // Current Redux state nikaal li

    localStorage.setItem(
      "cart",
      JSON.stringify(state.cart)
    )
    // Jab bhi state change hogi
    // Cart wala part localStorage me save ho jayega

  } catch (error) {

    console.log("Could not save cart", error)
    // Agar save karte time error aaye
    // To app crash na ho

  }

})

export default store
// Store ko export kar diya taaki App me use kar sako