import { api } from "../Api";

export const authslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.mutation({
      query: (mobile) => ({
        url: "gateway/auth/get-user",
        method: "POST",
        body: { MobileNo: mobile },
      }),
    }),

    checkMobileExists: builder.mutation({
      query: (phone) => ({
        url: "gateway/auth/search-mobile",
        method: "POST",
        body: { MobileNo: phone },
      }),
    }),
    verifyOtp: builder.mutation({
      query: ({ mobile, otp }) => ({
        url: "gateway/auth/verify-otp",
        method: "POST",
        body: { mobile, otp },
      }),
    }),
    createMobilenumber: builder.mutation({
      query: (userData) => ({
        url: "gateway/auth/create-mobile",
        method: "POST",
        body: {
          MobileNo: userData.mobileNo,
          FirstName: userData.firstName,
          LastName: userData.lastName,
          Profile_Image_Base64: userData.profileImageBase64,
          Gender: userData.gender,
          CityId: userData.cityId,
          UserCode: userData.userCode,
          FullName: userData.fullName,
          DOB: userData.dob,
        },
      }),
    }),

    updateMobileNumber: builder.mutation({
      query: (userData) => {
        return {
          url: "gateway/auth/update-mobile",
          method: "PUT",
          body: userData,
          headers: {
            "Content-Type": "application/json",
          },
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useCheckMobileExistsMutation,
  useVerifyOtpMutation,
  useCreateMobilenumberMutation,
  useUpdateMobileNumberMutation,
  useGetUserMutation,
} = authslice;
