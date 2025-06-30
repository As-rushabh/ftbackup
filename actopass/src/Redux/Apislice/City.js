import { api } from "../Api";

export const Cityslice = api.injectEndpoints({
  tagTypes: ["City"],
  endpoints: (builder) => ({
    getCity: builder.query({
      query: () => ({
        url: "gateway/citylist",
        method: "GET",
      }),
      providesTags: ["City"],
    }),
  }),
  overrideExisting: true,
});

export const { useGetCityQuery } = Cityslice;
