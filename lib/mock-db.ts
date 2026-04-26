export type UserRole = 'resident' | 'staff' | 'admin';

export type UserRecord = {
  id: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: 'verified' | 'pending';
};

export type ResidentRecord = {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  subdivision: string;
  block: string;
  lot: string;
  yearsLived: number;
  occupation: string;
  voter: 'YES' | 'NO';
  status: 'PERMANENT' | 'TRANSIENT';
};

export type RequestRecord = {
  id: string;
  residentName: string;
  type: string;
  dateFiled: string;
  priority: 'URGENT' | 'MEDIUM' | 'STANDARD' | 'LOW';
  status: 'Pending' | 'Processing' | 'Completed' | 'Ready for Pickup';
  assignedTo: string;
  purpose?: string;
};

export type ComplaintRecord = {
  id: string;
  residentName: string;
  category: 'Noise' | 'Sanitation' | 'Dispute' | 'Flooding' | 'Others';
  address: string;
  description: string;
  status: 'On Going' | 'Resolved' | 'Escalated' | 'Under Review';
};

const users: UserRecord[] = [
  {
    id: 'usr-001',
    username: 'admin',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    status: 'verified',
  },
  {
    id: 'usr-002',
    username: 'user',
    password: 'user123',
    firstName: 'Sample',
    lastName: 'User',
    role: 'resident',
    status: 'verified',
  },
  {
    id: 'usr-003',
    username: 'josh',
    password: 'resident123',
    firstName: 'Joshua',
    lastName: 'Bacalo',
    role: 'resident',
    status: 'verified',
  },
];

const residents: ResidentRecord[] = [
  {
    id: 'res-001',
    firstName: 'Juan',
    middleName: 'Santos',
    lastName: 'Reyes',
    subdivision: 'Greenview Estates',
    block: '12',
    lot: '04',
    yearsLived: 15,
    occupation: 'Software Engineer',
    voter: 'YES',
    status: 'PERMANENT',
  },
  {
    id: 'res-002',
    firstName: 'Maria',
    middleName: 'Elena',
    lastName: 'Cruz',
    subdivision: 'Sunnyvale Estates',
    block: '03',
    lot: '22',
    yearsLived: 4,
    occupation: 'Teacher',
    voter: 'NO',
    status: 'TRANSIENT',
  },
  {
    id: 'res-003',
    firstName: 'Ricardo',
    middleName: 'P.',
    lastName: 'Gomez',
    subdivision: 'Pinecrest Village',
    block: '08',
    lot: '15',
    yearsLived: 22,
    occupation: 'Business Owner',
    voter: 'YES',
    status: 'PERMANENT',
  },
];

const requests: RequestRecord[] = [
  {
    id: 'REQ-2024-0891',
    residentName: 'Juan Dela Cruz',
    type: 'Barangay Clearance',
    dateFiled: '2024-10-24T09:15:00.000Z',
    priority: 'URGENT',
    status: 'Ready for Pickup',
    assignedTo: 'Staff A',
  },
  {
    id: 'REQ-2024-0895',
    residentName: 'Maria Santos',
    type: 'Community Tax Certificate',
    dateFiled: '2024-10-25T11:20:00.000Z',
    priority: 'STANDARD',
    status: 'Processing',
    assignedTo: 'Staff B',
  },
  {
    id: 'REQ-2024-0902',
    residentName: 'Pedro Reyes',
    type: 'Business Permit Renewal',
    dateFiled: '2024-10-27T08:30:00.000Z',
    priority: 'MEDIUM',
    status: 'Pending',
    assignedTo: 'Staff A',
  },
];

const complaints: ComplaintRecord[] = [
  {
    id: 'cmp-001',
    residentName: 'Juan Dela Cruz',
    category: 'Noise',
    address: 'Zone 4, Maple Street',
    description: 'Persistent loud music coming from the neighbor\'s house after midnight.',
    status: 'On Going',
  },
  {
    id: 'cmp-002',
    residentName: 'Maria Santos',
    category: 'Sanitation',
    address: 'Block 7, Narra Street',
    description: 'Improper garbage disposal is attracting pests near the drainage.',
    status: 'Under Review',
  },
];

export const mockDb = {
  users,
  residents,
  requests,
  complaints,
};

export function nextId(prefix: string, records: { id: string }[]) {
  return `${prefix}-${String(records.length + 1).padStart(3, '0')}`;
}

export function findUserByCredentials(username: string, password: string) {
  return users.find((user) => user.username === username && user.password === password) ?? null;
}

export function findUserByUsername(username: string) {
  return users.find((user) => user.username === username) ?? null;
}
