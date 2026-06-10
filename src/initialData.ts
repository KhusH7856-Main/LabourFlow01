import { Project, Worker, PushNotification, TelemetryLog } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-horizon',
    title: 'The Horizon Villa',
    location: 'Austin, TX',
    gcPartner: 'Skyline Construction Group',
    clientPhone: '+1 (555) 0192',
    completion: 68,
    pendingEscrow: 12450,
    escrowReleased: 25000,
    geofenceStatus: 'Active',
    footprint: '12,400 sq ft',
    dailyPhotos: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80'
    ],
    milestones: [
      {
        id: 'ms-1',
        title: 'Foundation Excavation & Concrete Pour',
        amount: 25000,
        status: 'Released',
        submitDate: 'May 10, 2026'
      },
      {
        id: 'ms-2',
        title: 'Framing & Level 1 Electrical Rough-In',
        amount: 12450,
        status: 'Pending Escrow Release',
        submitDate: 'Jun 05, 2026'
      },
      {
        id: 'ms-3',
        title: 'Drywalling & Plumbing Inspection',
        amount: 18000,
        status: 'Not Started'
      },
      {
        id: 'ms-4',
        title: 'Interior Painting & Appliance Mounting',
        amount: 15200,
        status: 'Not Started'
      }
    ],
    messages: [
      {
        id: 'msg-1',
        sender: 'GC',
        text: 'Framework for Level 1 partition walls are completed. Take a look at the live photo stream!',
        timestamp: '09:12 AM'
      },
      {
        id: 'msg-2',
        sender: 'Client',
        text: 'Looks awesome. Are we still on track for rough plumbing sign-off?',
        timestamp: '10:04 AM'
      },
      {
        id: 'msg-3',
        sender: 'GC',
        text: 'Yes! Inspector scheduled for Friday morning. I will notify you through the app as soon as they sign off.',
        timestamp: '10:15 AM'
      }
    ]
  },
  {
    id: 'proj-metropolitan',
    title: 'The Metropolitan Tower',
    location: 'Chicago, IL',
    gcPartner: 'Apex Engineering Ltd',
    clientPhone: '+1 (555) 7891',
    completion: 42,
    pendingEscrow: 85000,
    escrowReleased: 150000,
    geofenceStatus: 'Active',
    footprint: '340,000 sq ft',
    dailyPhotos: [
      'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80'
    ],
    milestones: [
      {
        id: 'ms-mt-1',
        title: 'Site Clearing & Slurry Wall Installs',
        amount: 150000,
        status: 'Released',
        submitDate: 'Mar 14, 2026'
      },
      {
        id: 'ms-mt-2',
        title: 'Substructure Excavation & Anchor Ties',
        amount: 85000,
        status: 'Pending Escrow Release',
        submitDate: 'May 28, 2026'
      },
      {
        id: 'ms-mt-3',
        title: 'Superstructure Core Pillars Grid 1-8',
        amount: 110000,
        status: 'Not Started'
      }
    ],
    messages: [
      {
        id: 'msg-mt-1',
        sender: 'GC',
        text: 'Substructure anchor tie verification completed by city engineers.',
        timestamp: 'Yesterday'
      }
    ]
  }
];

export const INITIAL_WORKERS: Worker[] = [
  {
    id: 'wrk-1',
    name: 'Devendra Kumar',
    role: 'Steel Rebar Mason',
    daysWorked: 14,
    salaryRate: 150,
    paid: 1800,
    unpaid: 300,
    qrCodeValue: 'BUILD-W-DVK-001',
    lastCheckedIn: '08:04 AM'
  },
  {
    id: 'wrk-2',
    name: 'Sarah Bennett',
    role: 'Electrical Lead Tech',
    daysWorked: 8,
    salaryRate: 180,
    paid: 1080,
    unpaid: 360,
    qrCodeValue: 'BUILD-W-SAB-002',
    lastCheckedIn: '07:55 AM'
  },
  {
    id: 'wrk-3',
    name: 'John Fletcher',
    role: 'Concrete Screeder',
    daysWorked: 11,
    salaryRate: 145,
    paid: 1450,
    unpaid: 145,
    qrCodeValue: 'BUILD-W-JFT-003',
    lastCheckedIn: '08:15 AM'
  }
];

export const INITIAL_NOTIFICATIONS: PushNotification[] = [
  {
    id: 'notif-1',
    type: 'milestone',
    text: 'Milestone #2 (Electrical Rough-In) submitted by general contractor Apex Skyline.',
    timestamp: '10 mins ago'
  },
  {
    id: 'notif-2',
    type: 'payment',
    text: 'Escrow payment of $25,000 cleared for Milestone #1.',
    timestamp: 'Yesterday'
  },
  {
    id: 'notif-3',
    type: 'info',
    text: 'Site supervisor completed 200m spatial geofence validation.',
    timestamp: '2 days ago'
  }
];

export const INITIAL_LOGS: TelemetryLog[] = [
  {
    id: 'log-1',
    node: 'ESCROW_ENGINE_3',
    message: 'Aura Eco-Villas dispute period expired. Releasing locked funds ($15,400)',
    timestamp: '10:14:48 AM',
    type: 'success'
  },
  {
    id: 'log-2',
    node: 'GPS_GEOFENCE_ANTENNA_1',
    message: 'Worker Devendra K. verified within 50m spatial offset from site center',
    timestamp: '10:15:32 AM',
    type: 'info'
  },
  {
    id: 'log-3',
    node: 'PAYMENT_BRIDGE_SECURE',
    message: 'Authorized Escrow contract code 0xF97316 for Horizon Group release',
    timestamp: '10:16:01 AM',
    type: 'success'
  }
];
