import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Appointment API functions
export const appointmentAPI = {
  // Book a new appointment
  bookAppointment: async (appointmentData) => {
    try {
      const response = await apiClient.post(
        "/appointments/book",
        appointmentData
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get appointments for a specific assistant
  getAssistantAppointments: async (assistantId) => {
    try {
      const response = await apiClient.get(
        `/appointments/assistant/${assistantId}`
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get all appointments (for admin)
  getAllAppointments: async () => {
    try {
      const response = await apiClient.get("/appointments/all");
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get appointment by ID
  getAppointmentById: async (appointmentId) => {
    try {
      const response = await apiClient.get(`/appointments/${appointmentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update appointment status
  updateAppointmentStatus: async (appointmentId, status) => {
    try {
      const response = await apiClient.put(
        `/appointments/${appointmentId}/status`,
        { status }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get appointments for current user (customer)
  getCustomerAppointments: async () => {
    try {
      const response = await apiClient.get("/appointments/customer");
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default appointmentAPI;
