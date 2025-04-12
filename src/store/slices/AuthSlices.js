import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        // accessToken: null,
        user: {
            id: null,
            email: null,
            phone: null,
            full_name: null,
            token: null,
            avatar: null,
            refCode: null,
        },
    },
    reducers: {
        loginSuccess: (state, action) => {
            // state.accessToken = action.payload;
            state.user = action.payload;
        },
        updateAvatar: (state, action) => {
            state.user.avatar = action.payload;
        },
        updateFullName: (state, action) => {
            state.user.full_name = action.payload;
        },
        logoutAccount: (state) => {
            state.user = {
                id: null,
                email: null,
                phone: null,
                full_name: null,
                token: null,
                avatar: null,
            };
        },
    },
});

export const { loginSuccess, updateAvatar, updateFullName, logoutAccount } = authSlice.actions;
export default authSlice.reducer;
