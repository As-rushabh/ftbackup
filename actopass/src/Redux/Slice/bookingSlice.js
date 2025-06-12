import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookingData: null,
  paymentPayload: null,
  passType: null,
  phonePeRes: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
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
  },
});

export const {
  setBookingData,
  setPaymentInitResponse,
  clearPaymentInitResponse,
  clearBookingData,
} = bookingSlice.actions;

export default bookingSlice.reducer;
