import { api } from "../Api";

export const paymentSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    createPayment: builder.mutation({
      query: (payload) => ({
        url: "api/Payment",
        method: "POST",
        body: payload,
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useCreatePaymentMutation } = paymentSlice;
