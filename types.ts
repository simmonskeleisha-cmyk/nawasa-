export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  category?: 'general' | 'outage' | 'billing' | 'meter' | 'service';
  sources?: string[];
}

export interface OfficeLocation {
  name: string;
  address: string;
  parish: string;
  generalHours: string;
  cashOfficeHours: string;
  phone?: string;
  isMainOffice?: boolean;
}

export interface OutageReport {
  id: string;
  type: 'burst_pipe' | 'water_outage' | 'low_pressure' | 'water_quality' | 'meter_issue';
  parish: string;
  address: string;
  contactName: string;
  contactPhone: string;
  description: string;
  reportedAt: string;
  status: 'Received' | 'Dispatched' | 'In Progress' | 'Resolved';
  referenceCode: string;
}

export interface MaintenanceRequest {
  id: string;
  serviceType: 'new_connection' | 'meter_test' | 'account_change' | 'disconnection_request' | 'reconnection';
  customerName: string;
  accountNumber?: string;
  phone: string;
  email: string;
  parish: string;
  address: string;
  preferredDate: string;
  timeSlot: 'Morning (8am - 12pm)' | 'Afternoon (12pm - 4pm)';
  notes?: string;
  status: 'Scheduled' | 'Pending Review';
  referenceCode: string;
}

export interface ScheduledNotice {
  id: string;
  title: string;
  area: string;
  parish: string;
  date: string;
  time: string;
  type: 'maintenance' | 'pipe_replacement' | 'emergency_repair';
  status: 'Active' | 'Upcoming';
}
