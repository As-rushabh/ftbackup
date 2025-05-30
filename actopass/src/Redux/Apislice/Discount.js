import { api } from "../Api";

export const discountApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // POST: Apply Discount
    applyDiscount: builder.mutation({
      query: ({
        eventId,
        BookingDate,
        mobileNo,
        totalTickets,
        SubDeatils,
        transactionId,
        transactionOrderId,
        transactionDate,
        totalAmount,
        couponMasterId,
        discountAmount,
        actoCoinAmount,
        emailId,
        finalAmount,
        totalGstPrice,
        totalWithoutGstPrice,
        discountMasterId,
        discountType,
        discountCode,
        freeBuyQty,
        passCreate,
      }) => ({
        url: "api/Discount",
        method: "POST",
        body: {
          EventMasterid: eventId,
          BookingDate: BookingDate,
          MobileNo: mobileNo,
          TotalTicketQty: totalTickets,
          SubDeatils: SubDeatils,
          TranscationId: transactionId,
          Transcation_OrderId: transactionOrderId,
          TranscationDate: transactionDate,
          TotalBookingAmount: totalAmount,
          CouponcodeMasterid: couponMasterId,
          DiscountAmount: discountAmount,
          ActoCoinAmount: actoCoinAmount,
          EmailId: emailId,
          FinalAmount: finalAmount,
          Total_GstPrice: totalGstPrice,
          TotalWithoutGstPrice: totalWithoutGstPrice,
          DiscountMasterid: discountMasterId,
          DiscountType: discountType,
          DisCountCode: discountCode,
          Free_Buy_y_Qty: freeBuyQty,
          PassCreate: passCreate,
        },
      }),
    }),

    // GET: Upcoming Discounts
    getUpcomingDiscounts: builder.query({
      query: ({ pageIndex, pageSize, organizerLoginId, eventMasterId }) => ({
        url: `api/Discount/UpcomingAllDiscount/${pageIndex}/${pageSize}`,
        method: "GET",
        params: {
          OrganizerLoginid: organizerLoginId,
          EventMasterId: eventMasterId,
        },
      }),
    }),

    
  }),
});

export const { useApplyDiscountMutation, useGetUpcomingDiscountsQuery } =
  discountApi;
