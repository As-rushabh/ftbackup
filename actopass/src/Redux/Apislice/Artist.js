import { api } from "../Api";

export const Artistslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getartist: builder.query({
      query: ({ page = 1, limit = 10 }) =>
        `api/Search/GetAllAsync-Artist/${page}/${limit}`,
      transformResponse: (response) => response.data.Artists,
    }),
  }),
  overrideExisting: true,
});

export const { useGetartistQuery } = Artistslice;
