import { api } from "../Api";

export const Cityslice = api.injectEndpoints({
  tagTypes: ["City"],
  endpoints: (builder) => ({
    getCity: builder.query({
      query: () => "api/City",
      headers: {
        "x-api-name": "get-city-list",
      },
      providesTags: ["City"],
    }),
  }),
  overrideExisting: true,
});

export const { useGetCityQuery } = Cityslice;
