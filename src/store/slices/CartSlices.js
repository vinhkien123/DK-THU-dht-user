import { createSlice } from '@reduxjs/toolkit';
import { updatePrice } from '~/utils/updatePrice';

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItems: [],
        totalAmount: 0,
        totalDiscount: 0,
        totalPay: 0,
    },
    reducers: {
        addToCart: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.item.id === action.payload.item.id);
            if (itemIndex >= 0) {
                state.cartItems[itemIndex].quantity += action.payload.quantity;
                state.cartItems[itemIndex].totalPrice += action.payload.totalPrice;
            } else {
                state.cartItems.push(action.payload);
            }
        },
        decrease: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.item.id === action.payload);
            if (state.cartItems[itemIndex].quantity > 1) {
                state.cartItems[itemIndex].quantity -= 1;
                state.cartItems[itemIndex].totalPrice -= updatePrice(
                    state.cartItems[itemIndex].item.price,
                    state.cartItems[itemIndex].item.discount,
                );
            }
        },
        increase: (state, action) => {
            const itemIndex = state.cartItems.findIndex((item) => item.item.id === action.payload);
            state.cartItems[itemIndex].quantity += 1;
            state.cartItems[itemIndex].totalPrice += updatePrice(
                state.cartItems[itemIndex].item.price,
                state.cartItems[itemIndex].item.discount,
            );
        },
        removeFromCart: (state, action) => {
            const newCartItems = state.cartItems.filter((item) => item.item.id !== action.payload);
            state.cartItems = newCartItems;
        },
    },
});

export const { addToCart, increase, decrease, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
