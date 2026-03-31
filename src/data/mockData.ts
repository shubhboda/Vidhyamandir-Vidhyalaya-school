import { Student, Teacher, Notification, FeeRecord, MarkRecord, InOutLog, Parent, Class } from '../types';

export const mockClasses: Class[] = [
  { id: 'c1', className: '10th', section: 'A' },
  { id: 'c2', className: '9th', section: 'B' },
];

export const mockParents: Parent[] = [
  { id: 'p1', name: 'Rajesh Sharma', phone: '+91 98765 43210', email: 'rajesh@example.com' },
  { id: 'p2', name: 'Suresh Patel', phone: '+91 98765 43211', email: 'suresh@example.com' },
];

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Arjun Sharma',
    rollNo: '101',
    classId: 'c1',
    parentId: 'p1',
    phone: '+91 98765 43210',
    address: '123, Green Valley, Delhi',
    status: 'active',
    inOutStatus: 'Inside',
  },
  {
    id: '2',
    name: 'Priya Patel',
    rollNo: '102',
    classId: 'c1',
    parentId: 'p2',
    phone: '+91 98765 43211',
    address: '456, Blue Hills, Mumbai',
    status: 'active',
    inOutStatus: 'Left',
  },
  {
    id: '3',
    name: 'Rohan Gupta',
    rollNo: '103',
    classId: 'c2',
    parentId: 'p1',
    phone: '+91 98765 43212',
    address: '789, Rose Garden, Bangalore',
    status: 'active',
    inOutStatus: 'Inside',
  },
];

export const mockTeachers: Teacher[] = [
  {
    id: '1',
    name: 'Dr. Meera Iyer',
    subject: 'Mathematics',
    salary: 75000,
    phone: '+91 99999 88888',
    email: 'meera@edupulse.com',
  },
  {
    id: '2',
    name: 'Prof. Vikram Singh',
    subject: 'Physics',
    salary: 70000,
    phone: '+91 99999 77777',
    email: 'vikram@edupulse.com',
  },
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Summer Vacation Starts',
    message: 'The school will remain closed from May 15th to June 30th for summer vacation.',
    createdAt: '2026-03-30T00:00:00Z',
    type: 'holiday',
  },
  {
    id: '2',
    title: 'Final Term Exams',
    message: 'Final term examinations for classes 9th and 10th will begin from April 10th.',
    createdAt: '2026-03-28T00:00:00Z',
    type: 'exam',
  },
  {
    id: '3',
    title: 'Emergency Drill',
    message: 'A fire safety drill will be conducted tomorrow at 11:00 AM.',
    createdAt: '2026-03-29T00:00:00Z',
    type: 'emergency',
  },
];

export const mockFeeRecords: FeeRecord[] = [
  { 
    id: 'f1', 
    studentId: '1', 
    totalAmount: 50000, 
    paidAmount: 50000, 
    pendingAmount: 0, 
    dueDate: '2026-04-01', 
    status: 'Paid' 
  },
  { 
    id: 'f2', 
    studentId: '2', 
    totalAmount: 50000, 
    paidAmount: 35000, 
    pendingAmount: 15000, 
    dueDate: '2026-04-01', 
    status: 'Pending' 
  },
];

export const mockMarks: MarkRecord[] = [
  { id: 'm1', studentId: '1', subject: 'Mathematics', marks: 95, examType: 'Final' },
  { id: 'm2', studentId: '1', subject: 'Physics', marks: 88, examType: 'Final' },
  { id: 'm3', studentId: '1', subject: 'Chemistry', marks: 92, examType: 'Final' },
];

export const mockLogs: InOutLog[] = [
  { id: 'l1', studentId: '1', timeIn: '2026-03-31T08:00:00Z', status: 'Inside' },
  { id: 'l2', studentId: '2', timeIn: '2026-03-31T08:15:00Z', status: 'Inside' },
  { id: 'l3', studentId: '2', timeIn: '2026-03-31T08:15:00Z', timeOut: '2026-03-31T14:30:00Z', status: 'Left' },
];
