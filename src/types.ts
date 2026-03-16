export type LeadStatus = 'New' | 'Contacted' | 'Interested' | 'Admission Done' | 'Lost';
export type LeadSource = 'Instagram' | 'Facebook' | 'WhatsApp' | 'Direct';
export type LeadScore = 'Hot' | 'Warm' | 'Cold';
export type FeeStatus = 'Collected' | 'Pending' | 'Overdue';
export type AttendanceStatus = 'Present' | 'Absent' | 'Late';
export type CallStatus = 'Picked' | 'Not Picked' | 'Callback';

export interface CallLog {
  id: string;
  date: string;
  duration: string;
  status: CallStatus;
  summary: string;
  purpose: 'Fee Reminder' | 'Enquiry Follow-up' | 'Attendance Alert' | 'Admission Follow-up';
  studentName: string;
}

export interface Lead {
  id: string;
  name: string;
  mobile: string;
  source: LeadSource;
  status: LeadStatus;
  score: LeadScore;
  course: string;
  lastAction: string;
  nextAction: string;
  callLogs: CallLog[];
}

export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  mobile: string;
  course: string;
  batchId: string;
  feeStatus: FeeStatus;
  pendingAmount: number;
  attendancePercent: number;
  performanceScore: number;
  performanceHistory: { month: string; score: number }[];
  timeline: { date: string; event: string; type: 'admission' | 'fee' | 'attendance' | 'test' | 'call' }[];
}

export interface Batch {
  id: string;
  name: string;
  subject: string;
  timing: string;
  faculty: string;
  capacity: number;
  studentCount: number;
  performance: number;
}

export interface Automation {
  id: string;
  name: string;
  trigger: string;
  action: string;
  status: 'Active' | 'Paused';
  timesFired: number;
}

export interface AIActivity {
  id: string;
  text: string;
  time: string;
}
