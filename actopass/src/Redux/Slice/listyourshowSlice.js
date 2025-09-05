import { createSlice } from "@reduxjs/toolkit";

const listYourSlice = createSlice({
  name: "list",
  initialState: {
    isAuthenticated: false,
    user: null,
    loginSource: null,
    otpData: null,
  },
  reducers: {
    setUser: (state, action) => {
      const { user, source } = action.payload;
      state.user = user;
      state.isAuthenticated = true;
      state.loginSource = source;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loginSource = null;
      state.otpData = null;
      localStorage.clear();
    },
    setOtpData: (state, action) => {
      state.otpData = action.payload;
    },
    clearOtpData: (state) => {
      state.otpData = null;
    },
  },
});

export const { logout, setUser, setOtpData, clearOtpData } =
  listYourSlice.actions;
export default listYourSlice.reducer;
