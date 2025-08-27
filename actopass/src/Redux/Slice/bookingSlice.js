import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  eventData: null,
  selectedPass: null,
  bookingData: null,
  paymentPayload: null,
  passType: null,
  phonePeRes: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setBookingFlowData: (state, action) => {
      const { eventData, selectedPass } = action.payload;
      state.eventData = eventData;
      state.selectedPass = selectedPass;
    },
    setBookingData: (state, action) => {
      state.bookingData = action.payload;
    },
    setPaymentInitResponse: (state, action) => {
      const { paymentPayload, passType, phonePeRes, BookingData } =
        action.payload;
      state.paymentPayload = paymentPayload;
      state.passType = passType;
      state.phonePeRes = phonePeRes;
      state.bookingData = BookingData || state.bookingData;
    },
    clearPaymentInitResponse: (state) => {
      state.paymentPayload = null;
      state.passType = null;
      state.phonePeRes = null;
    },
    clearBookingData: (state) => {
      state.bookingData = null;
    },
    clearBookingFlowData: (state) => {
      state.eventData = null;
      state.selectedPass = null;
    },
  },
});

export const {
  setBookingFlowData,
  setBookingData,
  setPaymentInitResponse,
  clearPaymentInitResponse,
  clearBookingData,
  clearBookingFlowData,
} = bookingSlice.actions;

export default bookingSlice.reducer;
