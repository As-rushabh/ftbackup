import { api } from "../Api";

export const Artistslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getartist: builder.query({
      query: () => "api/Search/GetAllAsync-Artist/1/10",
      transformResponse: (response) => response.data.Artists,
    }),
  }),

  overrideExisting: true,
});

export const { useGetartistQuery } = Artistslice;
