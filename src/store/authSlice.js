import {createSlice} from "@reduxjs/toolkit";
import {setCookie, getCookie, deleteCookie} from "../utils/cookies";

const initialToken = getCookie("token") || null;
const initialUser = JSON.parse(localStorage.getItem("user")) || null;

const authSlice = createSlice({
    name: "auth",
    initialState: {token: initialToken, user: initialUser},
    reducers: {
        loginSuccess: (state, action) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            setCookie("token", action.payload.token, 1);
            localStorage.setItem("user", JSON.stringify(action.payload.user));
        },
        logout: (state) => {
            state.token = null;
            state.user = null;
            deleteCookie("token");
            localStorage.removeItem("user");
        },
    },
});

export const {loginSuccess, logout} = authSlice.actions;
export default authSlice.reducer;
