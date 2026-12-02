import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    language: "he",
    theme: "light",
    fontSize: 16,
};

const settingsSlice = createSlice({
    name: "settings",
    initialState,
    reducers: {},
});

export default settingsSlice.reducer;