import { configureStore } from "@reduxjs/toolkit";
import mycartSlicer from "./cartSlicer";
import toastSlicer from "./toastSlicer";

const store = configureStore({
    reducer: {
        cart: mycartSlicer,
        toast: toastSlicer
    }
})

export default store;
