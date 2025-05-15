import { api } from "../Api";

export const ticketSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    getUserTickets: builder.query({
      query: ({ mobile, type = "Upcoming", pageIndex = 1, pageCount = 10 }) =>
        `api/BookTicketList/AllTicket/${mobile}/${type}?PageIndex=${pageIndex}&PageCount=${pageCount}`,
    }),
    getTicketById: builder.query({
      query: (BookTicketid) =>
        `api/BookTicketList/BookTicketid/${BookTicketid}`,
    }),
  }),
  overrideExisting: true,
});

export const { useGetUserTicketsQuery, useGetTicketByIdQuery } = ticketSlice;
