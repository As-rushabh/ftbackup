import { api } from "../Api";

export const CityWiseslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getwiseCity: builder.query({
      query: ({ city = "", page = 1, size = 12 }) =>
        `api/Search/SearchData-CityWise/${page}/${size}?searchBy=${encodeURIComponent(
          city
        )}`,
      providesTags: ["City"],
      transformResponse: (response) => {
        const data = response?.data || {};
        return {
          events: data.UpcomingEventsView || [],
          totalPages: data.TotalPages || 0,
          totalRecords: data.TotalRecords || 0,
          currentPage: data.CurrentPage || 1,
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

    getComboQtyDetails: builder.query({
      query: (eventMasterId) =>
        `api/EventMaster_Session_ComoboType/GetComoboQty_Details/${eventMasterId}`,
    }),
    getComboTypeDetails: builder.query({
      query: ({ eventMasterId, TicketQty }) =>
        `api/EventMaster_Session_ComoboType/GetComobo_Type_Details/${eventMasterId}/${TicketQty}`,
    }),

    getSessionTypeDetails: builder.query({
      query: (eventMasterId) =>
        `api/EventMaster_Session_ComoboType/GetSession_Type_Details/${eventMasterId}`,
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
  useGetComboQtyDetailsQuery,
  useGetComboTypeDetailsQuery,
  useGetSessionTypeDetailsQuery,
} = CityWiseslice;
