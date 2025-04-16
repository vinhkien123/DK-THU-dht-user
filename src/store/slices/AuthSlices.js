import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        token: null,
    },
    reducers: {
        logoutAccount: (state) => {
            state.token = null;
        },
        loginToken: (state, action) => {
            state.token = action.payload;
        },
    },
});

export const { logoutAccount, loginToken } = authSlice.actions;
export default authSlice.reducer;
