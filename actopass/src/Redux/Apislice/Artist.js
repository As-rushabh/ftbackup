import { api } from "../Api";

export const Artistslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getartist: builder.query({
      query: ({ page = 1, limit = 10 }) => `gateway/artists/${page}/${limit}`,
      transformResponse: (response) => {
        return response?.data || { Artists: [] };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useGetartistQuery } = Artistslice;
