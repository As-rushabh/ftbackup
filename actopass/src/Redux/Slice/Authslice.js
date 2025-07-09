import { createSlice } from "@reduxjs/toolkit";
const getInitialAuthState = () => {
  if (typeof window !== "undefined") {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const isAuthenticated =
      localStorage.getItem("isAuthenticated") === "true" ||
      localStorage.getItem("isAuthenticated") === true;
    return {
      showLoginModal: false,
      isAuthenticated: isAuthenticated || false,
      user: storedUser || null,
    };
  }

  return {
    showLoginModal: false,
    isAuthenticated: false,
    user: null,
  };
};

const authSlice = createSlice({
  name: "auth",
  initialState: getInitialAuthState(),

  reducers: {
    openLoginModal: (state) => {
      state.showLoginModal = true;
    },
    closeLoginModal: (state) => {
      state.showLoginModal = false;
    },
    login: (state, action) => {
      const userData = action.payload;
      state.isAuthenticated = true;
      state.user = userData;
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("isAuthenticated", "true");

      if (userData.AuthorizationKey) {
        sessionStorage.setItem("AuthorizationKey", userData.AuthorizationKey);
      }
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.removeItem("user");
      localStorage.setItem("isAuthenticated", "false");
      sessionStorage.removeItem("AuthorizationKey");
    },
    setUser: (state, action) => {
      const userData = action.payload;
      state.user = userData;
      state.isAuthenticated = true;
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("isAuthenticated", "true");

      if (userData.AuthorizationKey) {
        sessionStorage.setItem("AuthorizationKey", userData.AuthorizationKey);
      }
    },
    clearAuth: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.showLoginModal = false;
      localStorage.removeItem("user");
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("AuthorizationKey");
      localStorage.removeItem(" ");
      sessionStorage.removeItem("AuthorizationKey");
    },
  },
});

export const {
  openLoginModal,
  closeLoginModal,
  login,
  logout,
  setUser,
  clearAuth,
} = authSlice.actions;
export default authSlice.reducer;
