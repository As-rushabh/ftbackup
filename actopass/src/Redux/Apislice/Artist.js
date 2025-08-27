import { api } from "../Api";

export const Artistslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getartist: builder.query({
      query: ({ page, limit }) => `gateway/artists/${page}/${limit}`,
      transformResponse: (response) => {
        return response?.data || { Artists: [] };
      },
    }),
    // Add the new endpoint for single artist
  }),
  overrideExisting: true,
});

export const { useGetartistQuery } = Artistslice;
