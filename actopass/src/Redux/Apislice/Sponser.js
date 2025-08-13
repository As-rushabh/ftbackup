import { api } from "../Api";

export const sponserApi = api.injectEndpoints({
  endpoints: (builder) => ({
    //  Sponsor List API
    getSponsorList: builder.query({
      query: ({ eventId, page = 1, limit = 10 }) =>
        `gateway/sponsor/list/${eventId}/${page}/${limit}`,
      transformResponse: (response) => {
        return { Sponsors: response?.Sponsor || [] };
      },
    }),

    //  Sponsor Details API
    getSponsorDetails: builder.query({
      query: (sponsorId) => `gateway/sponsor/details/${sponsorId}`,
      transformResponse: (response) => {
        return response || {};
      },
    }),
  }),
  overrideExisting: true,
});

export const { useGetSponsorListQuery, useGetSponsorDetailsQuery } = sponserApi;
