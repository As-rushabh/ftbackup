import { configureStore } from "@reduxjs/toolkit";
import { api } from "./Api";
import cityReducer from "./Slice/citySlice";
import authReducer from "./Slice/Authslice";
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    city: cityReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
