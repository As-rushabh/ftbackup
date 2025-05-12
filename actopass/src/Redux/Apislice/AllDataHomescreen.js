import { api } from "../Api";
export const Alldataslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getAlldata: builder.query({
      query: ({ cityName, pageIndex = 1 }) =>
        `api/HomeScreen/AllData_Location_Datewise/${cityName}/${pageIndex}/12`,
    }),
  }),
  overrideExisting: true,
});

export const { useGetAlldataQuery } = Alldataslice;
