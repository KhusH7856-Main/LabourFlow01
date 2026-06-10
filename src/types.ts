export interface Milestone {
  id: string;
  title: string;
  amount: number;
  status: 'Released' | 'Pending Escrow Release' | 'Not Started';
  submitDate?: string;
}

export interface Message {
  id: string;
  sender: 'GC' | 'Client' | 'System';
  text: string;
  timestamp: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  gcPartner: string;
  clientPhone: string;
  completion: number;
  pendingEscrow: number;
  escrowReleased: number;
  milestones: Milestone[];
  dailyPhotos: string[];
  messages: Message[];
  geofenceStatus: 'Active' | 'Inactive';
  footprint: string;
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  daysWorked: number;
  salaryRate: number; // daily rate
  paid: number;
  unpaid: number;
  qrCodeValue: string;
  lastCheckedIn?: string;
}

export interface PushNotification {
  id: string;
  type: 'info' | 'milestone' | 'payment' | 'alert';
  text: string;
  timestamp: string;
}

export interface TelemetryLog {
  id: string;
  node: string;
  message: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'alert';
}
