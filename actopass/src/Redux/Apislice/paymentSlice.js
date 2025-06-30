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
      query: (payload) => ({
        url: "/gateway/booking/start-payment",
        method: "POST",
        body: payload,
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useCreatePaymentMutation } = paymentSlice;
