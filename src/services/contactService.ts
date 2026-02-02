import { API_BASE_URL } from '@/config/api';

export interface ContactData {
  name: string;
  phone: string;
  email?: string;
  test?: string;
  message?: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  data?: {
    contact: ContactData & { _id: string; createdAt: string };
  };
  errors?: Array<{ msg: string; path: string }>;
}

export const submitContactForm = async (contactData: ContactData): Promise<ContactResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/contacts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(contactData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to submit contact form');
  }

  return data;
};
