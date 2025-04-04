import { createSlice } from '@reduxjs/toolkit';

const viewedSlice = createSlice({
    name: 'viewed',
    initialState: {
        viewedItems: [],
    },
    reducers: {
        addToViewed: (state, action) => {
            const itemIndex = state.viewedItems.findIndex((item) => item.id === action.payload.id);
            if (itemIndex >= 0) {
                // state.viewedItems.filter((item) => item.id !== action.payload.id);
                // state.viewedItems.push(action.payload);
                state.viewedItems = [state.viewedItems[itemIndex], ...state.viewedItems.filter((item) => item.id !== action.payload.id)]
            } else {
                state.viewedItems.unshift(action.payload);
            }
            // state.totalPay = state.cartItems.reduce((total, item) => total + item.totalPrice, 0);
        },

        removeViewed: (state) => {
            state.viewedItems = [];
        },
    },
});

export const { addToViewed, removeViewed } = viewedSlice.actions;
export default viewedSlice.reducer;
