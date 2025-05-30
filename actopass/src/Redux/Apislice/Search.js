import { api } from "../Api";

export const SearchSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    searchEventsAndCities: builder.query({
      query: ({ pageIndex = 1, pageSize = 10, searchBy = "" }) =>
        `api/Search/SearchData-EventAndCityWise/${pageIndex}/${pageSize}?searchBy=${encodeURIComponent(
          searchBy
        )}`,
      providesTags: ["SearchResults"],
    }),
    searchCities: builder.query({
      query: ({ pageIndex = 1, pageSize = 10, searchBy = "" }) =>
        `api/Search/SearchData-CityWise/${pageIndex}/${pageSize}?searchBy=${encodeURIComponent(
          searchBy
        )}`,
      providesTags: ["SearchResults"],
    }),
  }),
  overrideExisting: true,
});

export const { useSearchEventsAndCitiesQuery, useSearchCitiesQuery } =
  SearchSlice;

