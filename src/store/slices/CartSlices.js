import { createSlice } from '@reduxjs/toolkit';

const calculateTotalPay = (items) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
};
const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItems: [],
        totalPay: 0,
        lengthCart: 0,
    },
    reducers: {
        addToCart: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.id === action.payload.id);
            if (itemIndex >= 0) {
                state.cartItems[itemIndex].quantity += action.payload.quantity;
                // state.cartItems[itemIndex].totalPrice += action.payload.totalPrice;
            } else {
                state.cartItems.unshift(action.payload);
                state.lengthCart += 1;
            }
            state.totalPay = calculateTotalPay(state.cartItems);
        },
        decrease: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.id === action.payload);
            if (state.cartItems[itemIndex].quantity > 1) {
                state.cartItems[itemIndex].quantity -= 1;
                // state.cartItems[itemIndex].totalPrice -=
                //     state.cartItems[itemIndex].item.discount_price ?? state.cartItems[itemIndex].item.price;
            }
            state.totalPay = calculateTotalPay(state.cartItems);
        },
        increase: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.id === action.payload);
            state.cartItems[itemIndex].quantity += 1;
            // state.cartItems[itemIndex].totalPrice +=
            //     state.cartItems[itemIndex].item.discount_price ?? state.cartItems[itemIndex].item.price;
            state.totalPay = calculateTotalPay(state.cartItems);
        },
        removeFromCart: (state, action) => {
            const newCartItems = state.cartItems.filter((item) => item.id !== action.payload);
            state.cartItems = newCartItems;
            state.lengthCart -= 1;
            state.totalPay = calculateTotalPay(state.cartItems);
        },
        removeAllCart: (state) => {
            state.cartItems = [];
            state.totalPay = 0;
            state.lengthCart = 0;
        },
        updatePrice: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.id === action.payload.productId);
            const item = state.cartItems[itemIndex];
            item.price = action.payload.data.currentPrice;
            state.totalPay = calculateTotalPay(state.cartItems);
        },
        updateStock: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.id === action.payload.productId);
            const item = state.cartItems[itemIndex];
            item.quantity = action.payload.data.currentStock;
            state.totalPay = calculateTotalPay(state.cartItems);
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

export const { addToCart, increase, decrease, removeFromCart, setTotalPay, removeAllCart, updatePrice } =
    cartSlice.actions;
export default cartSlice.reducer;
