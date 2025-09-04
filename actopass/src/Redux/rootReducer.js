import { combineReducers } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import cityReducer from "./Slice/citySlice";
import authReducer from "./Slice/Authslice";
import eventFormReducer from "./Slice/eventFormSlice";
import bookingReducer from "./Slice/bookingSlice";
import trackingReducer from "./Slice/trackingSlice";
import listReducer from "./Slice/listyourshowSlice";
import { api } from "./Api";


const trackingPersistConfig = {
  key: "tracking",
  storage,
};

const rootReducer = combineReducers({
  [api.reducerPath]: api.reducer,
  city: cityReducer,
  auth: authReducer,
  eventForm: eventFormReducer,
  list: listReducer,
  booking: bookingReducer,
  tracking: persistReducer(trackingPersistConfig, trackingReducer),
});

export default rootReducer;
