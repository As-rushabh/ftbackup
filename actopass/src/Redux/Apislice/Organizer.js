import { api } from "../Api";

export const listYourShowApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createListYourShow: builder.mutation({
      query: (payload) => ({
        url: "/gateway/list-your-show", 
        method: "POST",
        body: payload,
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useCreateListYourShowMutation } = listYourShowApi;
