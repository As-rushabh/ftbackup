import { api } from "../Api";

export const CityWiseslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getwiseCity: builder.query({
      query: ({ city = "", page = 1, size = 12 }) =>
        `api/Search/SearchData-CityWise/${page}/${size}?searchBy=${encodeURIComponent(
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
    getListofVenues: builder.query({
      query: ({ eventMasterId, OrganizerLoginid }) =>
        `api/ListofVenues/Venues/${OrganizerLoginid}/${eventMasterId}`,
    }),
    getEventsDateTime: builder.query({
      query: ({ eventMasterId }) =>
        `api/EventDateTime/get_eventmasterbyid/${eventMasterId}`,
    }),
    getTicketType: builder.query({
      query: ({ eventMasterId }) => `api/TicketType/${eventMasterId}`,
    }),
  }),

  overrideExisting: true,
});

export const {
  useGetwiseCityQuery,
  useGetEventsDetailsQuery,
  useGetListofVenuesQuery,
  useGetEventsDateTimeQuery,
  useGetTicketTypeQuery,
} = CityWiseslice;
