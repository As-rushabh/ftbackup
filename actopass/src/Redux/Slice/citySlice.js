import { createSlice } from "@reduxjs/toolkit";
const savedCity = localStorage.getItem("selectedCity") || "Surat";
const initialState = {
  selectedCity: savedCity,
};

const citySlice = createSlice({
  name: "city",
  initialState,
  reducers: {
    setCity: (state, action) => {
      state.selectedCity = action.payload;
      localStorage.setItem("selectedCity", action.payload);
    },
  },
});

export const { setCity } = citySlice.actions;
export default citySlice.reducer;
