import { createSlice } from "@reduxjs/toolkit";

const mycartSlicer = createSlice({
    name:"cart",
    initialState:{
        cartItems:[],
        cartCount:0,
    },

    reducers:{
        addtoCart(state,action){
            state.cartItems.push(action.payload),
            state.cartCount = state.cartItems.length
        },

        deleteItem(state,action){
           state.cartItems =  state.cartItems.filter((p)=> p.id !== action.payload
        ),
            state.cartCount = state.cartItems.length
        }
    }
})

export const {addtoCart, deleteItem} = mycartSlicer.actions
export default mycartSlicer.reducer