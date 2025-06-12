import { configureStore } from "@reduxjs/toolkit";
import { api } from "./Api";
import cityReducer from "./Slice/citySlice";
import authReducer from "./Slice/Authslice";
import eventFormReducer from "./Slice/eventFormSlice";
// import paymentReducer from "./Slice/paymentSlice"; 
import bookingReducer from "./Slice/bookingSlice";
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    city: cityReducer,
    auth: authReducer,
    eventForm: eventFormReducer,
    // payment: paymentReducer,
    booking: bookingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
