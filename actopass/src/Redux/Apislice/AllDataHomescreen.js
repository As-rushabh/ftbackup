import { api } from "../Api";
export const Alldataslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getAlldata: builder.query({
      query: ({ cityName, pageIndex = 1 }) =>
        `gateway/events/${cityName}/${pageIndex}`,
    }),
  }),
  overrideExisting: true,
});

export const { useGetAlldataQuery } = Alldataslice;
