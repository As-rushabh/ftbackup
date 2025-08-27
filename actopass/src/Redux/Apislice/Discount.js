import { api } from "../Api";

export const discountApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // POST: Apply Discount
    applyDiscount: builder.mutation({
      query: (payload) => ({
        url: "gateway/discount/apply",
        method: "POST",
        body: {
          ...payload,
          EventMasterid: payload.eventId,
          BookingDate: payload.BookingDate,
          MobileNo: payload.mobileNo,
          TotalTicketQty: payload.totalTickets,
          SubDeatils: payload.SubDeatils,
          TranscationId: payload.transactionId,
          Transcation_OrderId: payload.transactionOrderId,
          TranscationDate: payload.transactionDate,
          TotalBookingAmount: payload.totalAmount,
          CouponcodeMasterid: payload.couponMasterId,
          DiscountAmount: payload.discountAmount,
          ActoCoinAmount: payload.actoCoinAmount,
          EmailId: payload.emailId,
          FinalAmount: payload.finalAmount,
          Total_GstPrice: payload.totalGstPrice,
          TotalWithoutGstPrice: payload.totalWithoutGstPrice,
          DiscountMasterid: payload.discountMasterId,
          DiscountType: payload.discountType,
          DisCountCode: payload.discountCode,
          Free_Buy_y_Qty: payload.freeBuyQty,
          PassCreate: payload.passCreate,
        },
      }),
    }),

    // GET: Upcoming Discounts
    getUpcomingDiscounts: builder.query({
      query: ({ pageIndex, pageSize, organizerLoginId, eventMasterId }) => ({
        url: `gateway/discount/upcoming/${pageIndex}/${pageSize}`,
        method: "GET",
        params: {
          OrganizerLoginid: organizerLoginId,
          EventMasterId: eventMasterId,
        },
      }),
    }),

    //  GET: Single Discount
    getSingleDiscount: builder.query({
      query: ({
        eventMasterId,
        promoCode,
        totalPrice,
        TotalTicketQty,
        mobileNo,
      }) =>
        `gateway/discount/single/${eventMasterId}/${promoCode}/${totalPrice}/${TotalTicketQty}?MobileNo=${mobileNo}`,
    }),
  }),
});

export const {
  useApplyDiscountMutation,
  useGetUpcomingDiscountsQuery,
  useGetSingleDiscountQuery,
  useLazyGetSingleDiscountQuery,
} = discountApi;
