export const complaintsSeed = [
  {
    id: 'CMP-1042',
    title: 'Wi-Fi outage in Block C library',
    category: 'IT Services',
    priority: 'High',
    status: 'In Progress',
    location: 'Library, 2nd Floor',
    createdAt: '2026-04-01 09:20 AM',
    assignee: 'Network Team',
    description: 'Internet access is unstable for students during project hours.',
  },
  {
    id: 'CMP-1041',
    title: 'Water leakage near hostel corridor',
    category: 'Maintenance',
    priority: 'Medium',
    status: 'Open',
    location: 'Hostel A, 1st Floor',
    createdAt: '2026-03-31 07:45 PM',
    assignee: 'Facility Desk',
    description: 'Leakage is making the floor slippery and unsafe.',
  },
  {
    id: 'CMP-1039',
    title: 'Cafeteria food quality complaint',
    category: 'Food Services',
    priority: 'Low',
    status: 'Resolved',
    location: 'Main Cafeteria',
    createdAt: '2026-03-30 01:10 PM',
    assignee: 'Vendor Manager',
    description: 'Students reported stale food during lunch service.',
  },
  {
    id: 'CMP-1036',
    title: 'Projector not working in seminar hall',
    category: 'Classroom Equipment',
    priority: 'High',
    status: 'Resolved',
    location: 'Seminar Hall 2',
    createdAt: '2026-03-29 10:30 AM',
    assignee: 'AV Support',
    description: 'The projector fails to connect with HDMI devices.',
  },
];

export const categoryOptions = [
  'All',
  'IT Services',
  'Maintenance',
  'Food Services',
  'Classroom Equipment',
  'Housekeeping',
  'Transport',
];

export const statusOptions = ['All', 'Open', 'In Progress', 'Resolved'];