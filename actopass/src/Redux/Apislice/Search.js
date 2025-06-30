import { api } from "../Api";

export const SearchSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    searchEventsAndCities: builder.query({
      query: ({ pageIndex = 1, pageSize = 10, searchBy = "" }) =>
        `gateway/search/event-city?pageIndex=${pageIndex}&pageSize=${pageSize}&searchBy=${encodeURIComponent(
          searchBy
        )}`,
      providesTags: ["SearchResults"],
    }),

    searchCities: builder.query({
      query: ({ pageIndex = 1, pageSize = 10, searchBy = "" }) =>
        `gateway/search/city?pageIndex=${pageIndex}&pageSize=${pageSize}&searchBy=${encodeURIComponent(
          searchBy
        )}`,
      providesTags: ["SearchResults"],
    }),
  }),
  overrideExisting: true,
});

export const { useSearchEventsAndCitiesQuery, useSearchCitiesQuery } =
  SearchSlice;
