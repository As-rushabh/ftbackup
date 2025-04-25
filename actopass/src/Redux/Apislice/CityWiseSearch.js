import { api } from "../Api";

export const CityWiseslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getwiseCity: builder.query({
      query: ({ city = "", page = 1, size = 12 }) =>
        `api/Search/SearchData-EventWise/${page}/${size}?searchBy=${encodeURIComponent(
          city
        )}`,
      invalidatesTags: ["City"],
      transformResponse: (response) => {
        const data = response.data;
        return {
          events: data.UpcomingEventsView || [],
          totalPages: data.TotalPages,
          totalRecords: data.TotalRecords,
          currentPage: data.CurrentPage,
        };
      },
    }),

    getEventsDetails: builder.query({
      query: ({ eventMasterId }) =>
        `api/HomeScreen/get_eventmasterbyid/${eventMasterId}`,
    }),
  }),

  overrideExisting: true,
});

export const { useGetwiseCityQuery, useGetEventsDetailsQuery } = CityWiseslice;
