import axios from "axios";
import { API_CONFIG } from "../configs/api.js";

/**
 * HTTP Request Utility với Axios
 * Cung cấp:
 * - Base URL configuration
 * - Default headers (Authorization, Content-Type)
 * - Centralized error handling
 * - Request/Response interceptors
 * - Token management và auto redirect khi hết hạn
 */

// Tạo axios instance với cấu hình mặc định
const httpClient = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
});

// Request Interceptor - Thêm token vào header trước khi gửi request
httpClient.interceptors.request.use(
    (config) => {
        // Log request để debug
        console.log(`🚀 [HTTP Request] ${config.method?.toUpperCase()} ${config.url}`, {
            headers: config.headers,
            data: config.data,
        });

        // Lấy token từ localStorage
        const token = localStorage.getItem("auth_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Thêm timestamp để tránh cache
        config.headers["X-Request-Time"] = new Date().getTime();

        return config;
    },
    (error) => {
        console.error("❌ [Request Error]", error);
        return Promise.reject(error);
    }
);

// Response Interceptor - Xử lý response và lỗi tập trung
httpClient.interceptors.response.use(
    (response) => {
        // Log successful response
        console.log(`✅ [HTTP Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, {
            status: response.status,
            data: response.data,
        });

        return response;
    },
    (error) => {
        const { response, config } = error;

        // Log error details
        console.error(`❌ [HTTP Error] ${config?.method?.toUpperCase()} ${config?.url}`, {
            status: response?.status,
            message: error.message,
            data: response?.data,
        });

        // Xử lý các loại lỗi khác nhau
        if (response) {
            switch (response.status) {
                case 401:
                    // Token hết hạn hoặc không hợp lệ
                    handleUnauthorized();
                    break;
                case 403:
                    // Không có quyền truy cập
                    handleForbidden();
                    break;
                case 404:
                    // Resource không tồn tại
                    handleNotFound();
                    break;
                case 422:
                    // Validation error
                    handleValidationError(response.data);
                    break;
                case 429:
                    // Too many requests
                    handleRateLimit();
                    break;
                case 500:
                case 502:
                case 503:
                case 504:
                    // Server errors
                    handleServerError(response.status);
                    break;
                default:
                    handleGenericError(response);
            }
        } else if (error.code === "ECONNABORTED") {
            // Timeout error
            handleTimeout();
        } else if (error.code === "ERR_NETWORK") {
            // Network error
            handleNetworkError();
        }

        return Promise.reject(error);
    }
);

// Error Handlers
const handleUnauthorized = () => {
    console.warn("🔐 Token hết hạn hoặc không hợp lệ. Đang redirect về trang login...");

    // Xóa token khỏi localStorage
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_data");

    // Redirect về trang login
    // Kiểm tra nếu đang sử dụng React Router
    if (typeof window !== "undefined") {
        window.location.href = "/login";
    }
};

const handleForbidden = () => {
    console.warn("🚫 Không có quyền truy cập resource này");
    // Có thể show notification hoặc redirect về trang chính
};

const handleNotFound = () => {
    console.warn("🔍 Resource không tồn tại");
    // Có thể show 404 page hoặc notification
};

const handleValidationError = (errorData) => {
    console.warn("⚠️ Validation Error:", errorData);
    // Có thể return formatted error messages để component xử lý
};

const handleRateLimit = () => {
    console.warn("⏰ Too many requests. Vui lòng thử lại sau.");
    // Có thể implement retry mechanism với exponential backoff
};

const handleServerError = (status) => {
    console.error(`🔥 Server Error (${status}). Vui lòng thử lại sau.`);
    // Có thể show generic error message
};

const handleTimeout = () => {
    console.error("⏱️ Request timeout. Vui lòng kiểm tra kết nối mạng.");
};

const handleNetworkError = () => {
    console.error("🌐 Network Error. Vui lòng kiểm tra kết nối internet.");
};

const handleGenericError = (response) => {
    console.error("❌ Unknown Error:", response);
};

// Convenience methods cho các HTTP methods phổ biến
const httpRequest = {
    // GET request
    get: (url, config = {}) => {
        return httpClient.get(url, config);
    },

    // POST request
    post: (url, data = {}, config = {}) => {
        return httpClient.post(url, data, config);
    },

    // PUT request
    put: (url, data = {}, config = {}) => {
        return httpClient.put(url, data, config);
    },

    // PATCH request
    patch: (url, data = {}, config = {}) => {
        return httpClient.patch(url, data, config);
    },

    // DELETE request
    delete: (url, config = {}) => {
        return httpClient.delete(url, config);
    },

    // Upload file với FormData
    upload: (url, formData, config = {}) => {
        return httpClient.post(url, formData, {
            ...config,
            headers: {
                ...config.headers,
                "Content-Type": "multipart/form-data",
            },
        });
    },

    // Download file
    download: (url, config = {}) => {
        return httpClient.get(url, {
            ...config,
            responseType: "blob",
        });
    },
};

// Utility functions để quản lý token
export const tokenUtils = {
    // Set token vào localStorage và header
    setToken: (token) => {
        localStorage.setItem("auth_token", token);
        httpClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    },

    // Remove token
    removeToken: () => {
        localStorage.removeItem("auth_token");
        delete httpClient.defaults.headers.common["Authorization"];
    },

    // Get current token
    getToken: () => {
        return localStorage.getItem("auth_token");
    },

    // Check if token exists
    hasToken: () => {
        return !!localStorage.getItem("auth_token");
    },
};

// Export axios instance để có thể custom thêm nếu cần
export { httpClient };

// Export default httpRequest object
export default httpRequest;
