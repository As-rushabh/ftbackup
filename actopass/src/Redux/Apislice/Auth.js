import { api } from "../Api";

export const authslice = api.injectEndpoints({
  endpoints: (builder) => ({
    checkMobileExists: builder.mutation({
      query: (phone) => ({
        url: "api/Mobile_Login/SearchMobileNo",
        method: "POST",
        body: {
          MobileNo: phone,
        },
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),

    createMobilenumber: builder.mutation({
      query: (userData) => ({
        url: "api/Mobile_Login/CreateMobileNo",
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
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),

    updateMobileNumber: builder.mutation({
      query: (userData) => ({
        url: "api/Mobile_Login/UpdateMobileNo",
        method: "PUT",
        body: {
          Mobile_Loginid: userData.mobileLoginId,
          FirstName: userData.firstName,
          LastName: userData.lastName,
          Profile_Image_Base64: userData.profileImageBase64,
          Gender: userData.gender,
          CityId: userData.cityId,
          FullName: userData.fullName,
          DOB: userData.dob,
        },
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useCheckMobileExistsMutation,
  useCreateMobilenumberMutation,
  useUpdateMobileNumberMutation,
} = authslice;
