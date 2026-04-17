import { configureStore } from "@reduxjs/toolkit";
import mycartSlicer from './cartSlicer'

const store = configureStore({
    
    reducer:{
        cart:mycartSlicer
        
        
    }
})

export default store