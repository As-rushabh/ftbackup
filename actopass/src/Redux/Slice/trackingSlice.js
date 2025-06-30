import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  DeviceUniqueId: "",
  DeviceType: "web", 
  IpAddress: "",
  Mobile_LoginId: 0,
};

const trackingSlice = createSlice({
  name: "tracking",
  initialState,
  reducers: {
    setTrackingData: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { setTrackingData } = trackingSlice.actions;
export default trackingSlice.reducer;
