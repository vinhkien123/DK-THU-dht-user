import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItems: [],
        totalPay: 0,
        lengthCart: 0,
    },
    reducers: {
        addToCart: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.item.id === action.payload.item.id);
            if (itemIndex >= 0) {
                state.cartItems[itemIndex].quantity += action.payload.quantity;
                state.cartItems[itemIndex].totalPrice += action.payload.totalPrice;
            } else {
                state.cartItems.push(action.payload);
                state.lengthCart += 1;
            }
            state.totalPay = state.cartItems.reduce((total, item) => total + item.totalPrice, 0);
        },
        decrease: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.item.id === action.payload);
            if (state.cartItems[itemIndex].quantity > 1) {
                state.cartItems[itemIndex].quantity -= 1;
                state.cartItems[itemIndex].totalPrice -=
                    state.cartItems[itemIndex].item.discount_price ?? state.cartItems[itemIndex].item.price;
            }
            state.totalPay = state.cartItems.reduce((total, item) => total + item.totalPrice, 0);
        },
        increase: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.item.id === action.payload);
            state.cartItems[itemIndex].quantity += 1;
            state.cartItems[itemIndex].totalPrice +=
                state.cartItems[itemIndex].item.discount_price ?? state.cartItems[itemIndex].item.price;
            state.totalPay = state.cartItems.reduce((total, item) => total + item.totalPrice, 0);
        },
        removeFromCart: (state, action) => {
            const newCartItems = state.cartItems.filter((item) => item.item.id !== action.payload);
            state.cartItems = newCartItems;
            state.lengthCart -= 1;
            state.totalPay = state.cartItems.reduce((total, item) => total + item.totalPrice, 0);
        },
        removeAllCart: (state) => {
            state.cartItems = [];
            state.totalPay = 0;
            state.lengthCart = 0;
        },
        // setTotalPay: (state) => {
        //     let total = 0;
        // state.cartItems.forEach((element) => {
        //     total += element.totalPrice;
        // });
        // state.totalPay = total;
        // },
    },
});

export const { addToCart, increase, decrease, removeFromCart, setTotalPay, removeAllCart } = cartSlice.actions;
export default cartSlice.reducer;
