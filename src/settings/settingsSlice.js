import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    language: "he",
    theme: "light",
    fontSize: 16,
};

const settingsSlice = createSlice({
    name: "settings",
    initialState,
    reducers: {
        changeLanguage(state, action) {
            state.language = state.language === "he" ? "en" : "he";
        },
        changeTheme(state, action) {
            state.theme = state.theme === "light" ? "dark" : "light";
        },
        changeFontSize(state, action) {
            state.fontSize = Math.min(30, Math.max(10, Number(action.payload)));
        },
        reset(state, action) {
            state.language = initialState.language;
            state.theme = initialState.theme;
            state.fontSize = initialState.fontSize;
        },
    },
});

export const { changeLanguage, changeTheme, changeFontSize, reset } = settingsSlice.actions;

export default settingsSlice.reducer;