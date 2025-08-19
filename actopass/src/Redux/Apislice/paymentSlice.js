import { api } from "../Api";

// export const paymentSlice = api.injectEndpoints({
//   endpoints: (builder) => ({
//     createPayment: builder.mutation({
//       query: ({ type, payload }) => {
//         let url = "";
//         switch (type) {
//           case "Combo Pass":
//             url = "gateway/payment/combo";
//             break;
//           case "Session Pass":
//             url = "gateway/payment/session";
//             break;
//           case "Single Day Pass":
//           default:
//             url = "gateway/payment/single";
//         }
//         return {
//           url,
//           method: "POST",
//           body: payload,
//         };
//       },
//     }),
//   }),
//   overrideExisting: true,
// });
export const paymentSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    createPayment: builder.mutation({
      query: (paymentData) => ({
        url: "/gateway/booking/start-payment",
        method: "POST",
        body: paymentData,
      }),
    }),

    finalizeBooking: builder.mutation({
      query: ({ transactionId, token }) => ({
        url: "/gateway/finalize/verify-and-finalize",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ transactionId }),
      }),
    }),

    submitAnswers: builder.mutation({
      query: (payload) => ({
        url: "/gateway/event/submit-answers",
        method: "POST",
        body: payload,
      }),
    }),

    lastTracking: builder.mutation({
      query: (payload) => ({
        url: "/gateway/visitors/tracking",
        method: "POST",
        body: payload,
      }),
    }),
  }),

  overrideExisting: true,
});

export const {
  useCreatePaymentMutation,
  useFinalizeBookingMutation,
  useSubmitAnswersMutation,
  useLastTrackingMutation,
} = paymentSlice;
