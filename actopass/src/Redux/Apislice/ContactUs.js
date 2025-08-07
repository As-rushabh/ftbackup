import { api } from "../Api";
export const contactUsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    contactUs: builder.mutation({
      query: (body) => ({
        url: "gateway/contactus",
        method: "POST",
        body,
        headers: {
          "Content-Type": "application/json",
        },
      }),
      transformResponse: (response, meta, arg) => {
        if (typeof response === "string") {
          try {
            return JSON.parse(response);
          } catch {
            return { raw: response };
          }
        }
        return response;
      },

      transformErrorResponse: (response) => {
        return {
          status: response.status,
          message: response.data?.message || "Failed to submit contact form",
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useContactUsMutation } = contactUsApi;
