import { configureStore } from "@reduxjs/toolkit";
import { api } from "./Api";
import cityReducer from "./Slice/citySlice";
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    city: cityReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
