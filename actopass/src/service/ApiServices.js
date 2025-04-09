import toast from "react-hot-toast";
import axios from "axios";
import config from "../config";

const API_BASE_URL = config.ADMIN_API_URL;

const apiService = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAdminData = async (ednpoint, customHeaders = {}) => {
  try {
    const response = await apiService.get(ednpoint, {
      headers: {
        ...apiService.defaults.headers,
        Authorization: localStorage.getItem("ds-admin-token"),
        ...customHeaders,
      },
    });
    return {
      isError: false,
      responseStatus: response.status,
      responseData: response.data,
      responseHeaders: response.headers,
    };
  } catch (error) {
    toast.error(
      error?.response?.data?.message ||
        error?.message ||
        "Something went wrong, please try again!"
    );
    return {
      isError: true,
      error,
      responseStatus: error?.response?.status,
      responseData: error?.response?.data,
      responseHeaders: error?.response?.headers,
    };
  }
};

export const posAdmintData = async (ednpoint, data, customHeaders = {}) => {
  try {
    const response = await apiService.post(ednpoint, data, {
      headers: {
        ...apiService.defaults.headers,
        Authorization: localStorage.getItem("ds-admin-token"),
        ...customHeaders,
      },
    });
    return {
      isError: false,
      responseStatus: response.status,
      responseData: response.data,
      responseHeaders: response.headers,
    };
  } catch (error) {
    toast.error(
      error?.response?.data?.message ||
        error?.message ||
        "Something went wrong, please try again!"
    );
    return {
      isError: true,
      error,
      responseStatus: error?.response?.status,
      responseData: error?.response?.data,
      responseHeaders: error?.response?.headers,
    };
  }
};

export const putAdminData = async (ednpoint, data, customHeaders = {}) => {
  try {
    const response = await apiService.put(ednpoint, data, {
      headers: {
        ...apiService.defaults.headers,
        Authorization: localStorage.getItem("ds-admin-token"),
        ...customHeaders,
      },
    });
    return {
      isError: false,
      responseStatus: response.status,
      responseData: response.data,
      responseHeaders: response.headers,
    };
  } catch (error) {
    toast.error(
      error?.response?.data?.message ||
        error?.message ||
        "Something went wrong, please try again!"
    );
    return {
      isError: true,
      error,
      responseStatus: error?.response?.status,
      responseData: error?.response?.data,
      responseHeaders: error?.response?.headers,
    };
  }
};

export const delAdmineteData = async (ednpoint, customHeaders = {}) => {
  try {
    const response = await apiService.delete(ednpoint, {
      headers: {
        ...apiService.defaults.headers,
        Authorization: localStorage.getItem("ds-admin-token"),
        ...customHeaders,
      },
    });
    return {
      isError: false,
      responseStatus: response.status,
      responseData: response.data,
      responseHeaders: response.headers,
    };
  } catch (error) {
    toast.error(
      error?.response?.data?.message ||
        error?.message ||
        "Something went wrong, please try again!"
    );
    return {
      isError: true,
      error,
      responseStatus: error?.response?.status,
      responseData: error?.response?.data,
      responseHeaders: error?.response?.headers,
    };
  }
};

export default apiService;
