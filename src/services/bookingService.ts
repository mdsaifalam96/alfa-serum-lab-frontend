import { API_ENDPOINTS } from '@/config/api';

export interface BookingData {
  name: string;
  phone: string;
  email?: string;
  date: string;
  timeSlot: string;
  address: string;
  landmark?: string;
  pincode?: string;
  tests?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  data?: {
    booking: BookingData & { _id: string; status: string; createdAt: string };
    notifications: {
      userSMS: { success: boolean; sid?: string; error?: string };
      userWhatsApp: { success: boolean; sid?: string; error?: string };
      labNotification: { success: boolean; sid?: string; error?: string };
    };
  };
  errors?: Array<{ msg: string; path: string }>;
}

export const createBooking = async (bookingData: BookingData): Promise<BookingResponse> => {
  const response = await fetch(API_ENDPOINTS.bookings, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookingData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to create booking');
  }

  return data;
};

export const getBookings = async (): Promise<{ success: boolean; count: number; data: any[] }> => {
  const response = await fetch(API_ENDPOINTS.bookings, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch bookings');
  }

  return data;
};

export const getBookingById = async (id: string): Promise<{ success: boolean; data: any }> => {
  const response = await fetch(`${API_ENDPOINTS.bookings}/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch booking');
  }

  return data;
};

export const updateBookingStatus = async (
  id: string,
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
): Promise<{ success: boolean; data: any }> => {
  const response = await fetch(`${API_ENDPOINTS.bookings}/${id}/status`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update booking status');
  }

  return data;
};

export const checkAPIHealth = async (): Promise<{ status: string; message: string }> => {
  const response = await fetch(API_ENDPOINTS.health);
  return response.json();
};
