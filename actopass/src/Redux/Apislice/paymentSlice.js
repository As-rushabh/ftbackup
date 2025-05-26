import { api } from "../Api";

export const paymentSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    createPayment: builder.mutation({
      query: ({ type, payload }) => {
        let url = "";

        switch (type) {
          case "Combo Pass":
            url = "api/Payment/comboProcessTransaction";
            break;
          case "Session Pass":
            url = "api/Payment/sessionProcessTransaction";
            break;
          case "Single Day Pass":
            url = "api/Payment";
            break;
          default:
            throw new Error("Invalid payment type");
        }

        return {
          url,
          method: "POST",
          body: payload,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useCreatePaymentMutation } = paymentSlice;
