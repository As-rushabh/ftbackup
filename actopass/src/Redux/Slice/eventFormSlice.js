import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formResponses: [], 
};

const eventFormSlice = createSlice({
  name: "eventForm",
  initialState,
  reducers: {
    setFormResponses(state, action) {
      state.formResponses = action.payload;
    },
    updateFormImage(state, action) {
      const { index, questionId, imageUrl } = action.payload;
      if (state.formResponses[index]) {
        state.formResponses[index][questionId] = imageUrl;
      }
    },
  },
});

export const { setFormResponses, updateFormImage } = eventFormSlice.actions;

export default eventFormSlice.reducer;
