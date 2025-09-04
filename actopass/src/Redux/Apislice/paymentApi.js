import { api } from "../Api";

export const paymentApi = api.injectEndpoints({
  endpoints: (builder) => ({
    comboPass: builder.mutation({
      query: (payload) => ({
        url: "gateway/combo",
        method: "POST",
        body: payload,
      }),
    }),
    sessionPass: builder.mutation({
      query: (payload) => ({
        url: "gateway/session",
        method: "POST",
        body: payload,
      }),
    }),
    singlePass: builder.mutation({
      query: (payload) => ({
        url: "gateway/single",
        method: "POST",
        body: payload,
      }),
    }),

    // Bookings Tracking Success
    bookingSuccessTracking: builder.mutation({
      query: (payload) => ({
        url: "gateway/booking-success-tracking",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useComboPassMutation,
  useSessionPassMutation,
  useSinglePassMutation,
  useBookingSuccessTrackingMutation, 
} = paymentApi;
