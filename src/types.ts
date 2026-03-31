export type Role = 'admin' | 'parent' | 'teacher';

export interface Class {
  id: string;
  className: string;
  section: string;
}

export interface Student {
  id: string;
  name: string;
  classId: string;
  parentId: string;
  phone: string;
  address: string;
  status: 'active' | 'inactive';
  rollNo: string;
  inOutStatus: 'Inside' | 'Left';
}

export interface Parent {
  id: string;
  name: string;
  phone: string;
  email: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  salary: number;
  phone: string;
  email: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'Present' | 'Absent';
}

export interface TeacherAttendance {
  id: string;
  teacherId: string;
  date: string;
  status: 'Present' | 'Absent';
}

export interface InOutLog {
  id: string;
  studentId: string;
  timeIn: string;
  timeOut?: string;
  status: 'Inside' | 'Left';
}

export interface FeeRecord {
  id: string;
  studentId: string;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  dueDate: string;
  status: 'Paid' | 'Pending';
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  paymentMethod: 'UPI' | 'Card' | 'Cash';
  transactionId: string;
  date: string;
}

export interface Receipt {
  id: string;
  paymentId: string;
  pdfUrl: string;
}

export interface MarkRecord {
  id: string;
  studentId: string;
  subject: string;
  marks: number;
  examType: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'holiday' | 'exam' | 'emergency' | 'fee' | 'attendance';
  createdAt: string;
}
