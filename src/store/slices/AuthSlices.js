import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        // accessToken: null,
        user: null
    },
    reducers: {
        loginSuccess: (state, action) => {
            // state.accessToken = action.payload;
            state.user = action.payload;
        },
        logoutAccount: (state) => {
            state.user = null
        }
    },
});

export const { loginSuccess, logoutAccount } = authSlice.actions;
export default authSlice.reducer;
