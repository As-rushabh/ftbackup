import { createSlice } from "@reduxjs/toolkit";
const listYourSlice = createSlice({
  name: "list",
  initialState: {
    isAuthenticated: false,
    user: null,
    loginSource: null,
  },
  reducers: {
    setUser: (state, action) => {
      const { user, source } = action.payload;
      console.log("userdata", user);

      state.user = user;
      state.isAuthenticated = true;
      state.loginSource = source;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loginSource = null;
      localStorage.clear();
    },
  },
});

export const { logout, setUser } = listYourSlice.actions;
export default listYourSlice.reducer;
