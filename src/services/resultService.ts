import { API_BASE_URL } from '@/config/api';

export interface ResultSearchData {
  registrationId: string;
  phone: string;
}

export interface Report {
  _id: string;
  registrationId: string;
  patientName: string;
  phone: string;
  testName: string;
  testDate: Date;
  reportDate: Date;
  status: 'processing' | 'ready' | 'delivered';
  reportUrl?: string;
  parameters?: Array<{
    name: string;
    value: string;
    unit: string;
    normalRange: string;
    status: 'normal' | 'low' | 'high';
  }>;
}

export interface ResultResponse {
  success: boolean;
  message?: string;
  data?: Report;
}

export const searchReport = async (searchData: ResultSearchData): Promise<ResultResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/results/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(searchData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Report not found');
  }

  return data;
};

export const downloadReport = async (reportId: string): Promise<Blob> => {
  const response = await fetch(`${API_BASE_URL}/api/results/${reportId}/download`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to download report');
  }

  return response.blob();
};

export const requestReportOnWhatsApp = async (reportId: string, phone: string): Promise<{ success: boolean; message: string }> => {
  const response = await fetch(`${API_BASE_URL}/api/results/${reportId}/whatsapp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ phone }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to send report');
  }

  return data;
};
