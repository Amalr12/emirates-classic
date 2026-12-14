import { commonApi } from "./commonApi";
import { serverURL } from "./serverURL";
import { getStoredToken } from "../utils/authStorage";

const getAuthHeader = () => {
    const token = getStoredToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
};

// Auth APIs
export const registerAPI = async (reqBody) => {
    return await commonApi("POST", `${serverURL}/register`, reqBody);
};

export const loginAPI = async (reqBody) => {
    return await commonApi("POST", `${serverURL}/login`, reqBody);
};

export const getProfileAPI = async () => {
    return await commonApi("GET", `${serverURL}/me`, null, getAuthHeader());
};

// Enquiry APIs (Public / User)
export const submitEnquiryAPI = async (reqBody) => {
    return await commonApi("POST", `${serverURL}/enquiries`, reqBody, getAuthHeader());
};

export const getMyEnquiriesAPI = async () => {
    return await commonApi("GET", `${serverURL}/enquiries/my`, null, getAuthHeader());
};

// Admin Enquiry Management APIs
export const getAdminEnquiriesAPI = async ({ status = "all", search = "" } = {}) => {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (search.trim()) params.set("search", search.trim());
    return await commonApi(
        "GET",
        `${serverURL}/admin/enquiries?${params.toString()}`,
        null,
        getAuthHeader()
    );
};

export const updateEnquiryStatusAPI = async (id, status) => {
    return await commonApi(
        "PATCH",
        `${serverURL}/admin/enquiries/${id}/status`,
        { status },
        getAuthHeader()
    );
};

export const deleteEnquiryAPI = async (id) => {
    return await commonApi(
        "DELETE",
        `${serverURL}/admin/enquiries/${id}`,
        null,
        getAuthHeader()
    );
};
