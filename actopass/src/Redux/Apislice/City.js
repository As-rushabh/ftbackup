import { api } from "../Api";

export const Cityslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getCity: builder.query({
      query: () => "api/City",
    }),
  }),
  overrideExisting: true,
});

export const { useGetCityQuery } = Cityslice;
