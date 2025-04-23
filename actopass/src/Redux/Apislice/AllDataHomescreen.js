import { api } from "../Api";

export const Alldataslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getAlldata: builder.query({
      query: (cityName) => `api/HomeScreen/AllData/${cityName}/1/12`,
    }),
  }),
  overrideExisting: true,
});

export const { useGetAlldataQuery } = Alldataslice;
