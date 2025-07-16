import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  DeviceUniqueId: "",
  DeviceType: "web",
  IpAddress: "",
  Mobile_LoginId: 0,
  VisitorsTrackingId: null,
};

const trackingSlice = createSlice({
  name: "tracking",
  initialState,
  reducers: {
    setTrackingData: (state, action) => {
      return { ...state, ...action.payload };
    },
    setTrackingId: (state, action) => {
      state.VisitorsTrackingId = action.payload;
    },
    resetTracking: () => initialState,
  },
});

export const { setTrackingData, setTrackingId, resetTracking } =
  trackingSlice.actions;

export default trackingSlice.reducer;
