import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
    try {
        const savedCart = localStorage.getItem("basketItems");
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) { return []; }
};

const loadHistory = () => {
    try {
        const savedHistory = localStorage.getItem("orderHistory");
        return savedHistory ? JSON.parse(savedHistory) : [];
    } catch (e) { return []; }
};

const initialState = {
    cartItems: loadCart(),
    cartCount: loadCart().reduce((total, item) => total + item.quantity, 0),
    orderHistory: loadHistory()
};

const mycartSlicer = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addtoCart(state, action) {
            const itemIndex = state.cartItems.findIndex(item => item.id === action.payload.id);
            if (itemIndex >= 0) {
                state.cartItems[itemIndex].quantity += 1;
            } else {
                state.cartItems.push({ ...action.payload, quantity: 1 });
            }
            state.cartCount = state.cartItems.reduce((total, item) => total + item.quantity, 0);
            localStorage.setItem("basketItems", JSON.stringify(state.cartItems));
        },
        incrementQuantity(state, action) {
            const item = state.cartItems.find(item => item.id === action.payload);
            if (item) {
                item.quantity += 1;
                state.cartCount = state.cartItems.reduce((total, item) => total + item.quantity, 0);
                localStorage.setItem("basketItems", JSON.stringify(state.cartItems));
            }
        },
        decrementQuantity(state, action) {
            const itemIndex = state.cartItems.findIndex(item => item.id === action.payload);
            if (itemIndex >= 0) {
                if (state.cartItems[itemIndex].quantity > 1) {
                    state.cartItems[itemIndex].quantity -= 1;
                } else {
                    state.cartItems.splice(itemIndex, 1);
                }
                state.cartCount = state.cartItems.reduce((total, item) => total + item.quantity, 0);
                localStorage.setItem("basketItems", JSON.stringify(state.cartItems));
            }
        },
        deleteItem(state, action) {
            state.cartItems = state.cartItems.filter((p) => p.id !== action.payload);
            state.cartCount = state.cartItems.reduce((total, item) => total + item.quantity, 0);
            localStorage.setItem("basketItems", JSON.stringify(state.cartItems));
        },
        clearCart(state) {
            state.cartItems = [];
            state.cartCount = 0;
            localStorage.removeItem("basketItems");
        },
        placeOrder(state, action) {
            const newOrder = {
                id: Date.now(),
                date: new Date().toLocaleDateString(),
                items: [...state.cartItems],
                total: action.payload.total,
                status: "Order Placed"
            };
            state.orderHistory.unshift(newOrder);
            localStorage.setItem("orderHistory", JSON.stringify(state.orderHistory));
            state.cartItems = [];
            state.cartCount = 0;
            localStorage.removeItem("basketItems");
        }
    }
})

export const { addtoCart, deleteItem, incrementQuantity, decrementQuantity, clearCart, placeOrder } = mycartSlicer.actions;
export default mycartSlicer.reducer;
