import { createSlice } from "@reduxjs/toolkit";

const toastSlicer = createSlice({
    name: "toast",
    initialState: {
        message: "",
        type: "success",
        visible: false
    },
    reducers: {
        showToast(state, action) {
            state.message = action.payload.message;
            state.type = action.payload.type || "success";
            state.visible = true;
        },
        hideToast(state) {
            state.visible = false;
        }
    }
})

export const { showToast, hideToast } = toastSlicer.actions;
export default toastSlicer.reducer;
