import { api } from "../Api";

export const visitorsTrackingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    trackVisitor: builder.mutation({
      query: (payload) => ({
        url: "/gateway/visitors-tracking",
        method: "POST",
        body: payload,
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useTrackVisitorMutation } = visitorsTrackingApi;