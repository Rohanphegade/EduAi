import { Lead, Student, Batch, Automation, AIActivity, CallLog } from '../types';

export const dummyCallLogs: CallLog[] = [
  { id: 'c1', studentName: 'Rahul Sharma', date: '2024-03-15 10:30 AM', duration: '2m 15s', status: 'Picked', summary: 'Interested in JEE batch, asked for fee structure.', purpose: 'Enquiry Follow-up' },
  { id: 'c2', studentName: 'Priya Patel', date: '2024-03-15 11:45 AM', duration: '0s', status: 'Not Picked', summary: 'No response after 3 rings.', purpose: 'Fee Reminder' },
  { id: 'c3', studentName: 'Amit Kumar', date: '2024-03-15 02:15 PM', duration: '1m 45s', status: 'Callback', summary: 'Busy right now, asked to call after 6 PM.', purpose: 'Admission Follow-up' },
];

export const dummyLeads: Lead[] = [
  {
    id: 'l1',
    name: 'Rahul Sharma',
    mobile: '+91 98765 43210',
    source: 'Instagram',
    status: 'Interested',
    score: 'Hot',
    course: 'JEE Advanced',
    lastAction: 'AI auto-replied to DM',
    nextAction: 'Follow up tomorrow — interested in JEE batch',
    callLogs: [dummyCallLogs[0]],
  },
  {
    id: 'l2',
    name: 'Sneha Gupta',
    mobile: '+91 87654 32109',
    source: 'Facebook',
    status: 'New',
    score: 'Warm',
    course: 'NEET Crash Course',
    lastAction: 'Lead captured from FB Ad',
    nextAction: 'Schedule AI intro call',
    callLogs: [],
  },
  {
    id: 'l3',
    name: 'Vikram Singh',
    mobile: '+91 76543 21098',
    source: 'WhatsApp',
    status: 'Contacted',
    score: 'Cold',
    course: 'Foundation Class 10',
    lastAction: 'AI sent course brochure',
    nextAction: 'Wait for response',
    callLogs: [],
  },
];

export const dummyStudents: Student[] = [
  {
    id: 's1',
    admissionNo: 'EDU-2024-001',
    name: 'Aryan Khan',
    mobile: '+91 99887 76655',
    course: 'JEE Main',
    batchId: 'b1',
    feeStatus: 'Pending',
    pendingAmount: 15000,
    attendancePercent: 85,
    performanceScore: 78,
    performanceHistory: [
      { month: 'Jan', score: 65 },
      { month: 'Feb', score: 72 },
      { month: 'Mar', score: 78 },
    ],
    timeline: [
      { date: '2024-01-10', event: 'Admission Done', type: 'admission' },
      { date: '2024-01-15', event: 'First Installment Paid', type: 'fee' },
      { date: '2024-02-10', event: 'Unit Test 1: 75/100', type: 'test' },
      { date: '2024-03-01', event: 'AI Call: Fee Reminder', type: 'call' },
    ],
  },
  {
    id: 's2',
    admissionNo: 'EDU-2024-002',
    name: 'Ananya Verma',
    mobile: '+91 88776 65544',
    course: 'NEET',
    batchId: 'b2',
    feeStatus: 'Collected',
    pendingAmount: 0,
    attendancePercent: 92,
    performanceScore: 88,
    performanceHistory: [
      { month: 'Jan', score: 80 },
      { month: 'Feb', score: 85 },
      { month: 'Mar', score: 88 },
    ],
    timeline: [
      { date: '2024-01-12', event: 'Admission Done', type: 'admission' },
      { date: '2024-01-20', event: 'Full Fees Paid', type: 'fee' },
      { date: '2024-03-05', event: 'Mock Test: 620/720', type: 'test' },
    ],
  },
  {
    id: 's3',
    admissionNo: 'EDU-2024-003',
    name: 'Rohan Mehra',
    mobile: '+91 77665 54433',
    course: 'JEE Advanced',
    batchId: 'b1',
    feeStatus: 'Overdue',
    pendingAmount: 25000,
    attendancePercent: 65,
    performanceScore: 45,
    performanceHistory: [
      { month: 'Jan', score: 55 },
      { month: 'Feb', score: 50 },
      { month: 'Mar', score: 45 },
    ],
    timeline: [
      { date: '2024-01-15', event: 'Admission Done', type: 'admission' },
      { date: '2024-02-15', event: 'Fee Overdue Alert', type: 'fee' },
      { date: '2024-03-10', event: 'AI Call: Absentee Alert', type: 'call' },
    ],
  },
];

export const dummyBatches: Batch[] = [
  { id: 'b1', name: 'JEE-2024-A', subject: 'PCM', timing: '08:00 AM - 12:00 PM', faculty: 'Dr. Sharma', capacity: 50, studentCount: 42, performance: 72 },
  { id: 'b2', name: 'NEET-2024-B', subject: 'PCB', timing: '01:00 PM - 05:00 PM', faculty: 'Prof. Gupta', capacity: 40, studentCount: 38, performance: 81 },
  { id: 'b3', name: 'FOUNDATION-X', subject: 'All', timing: '05:30 PM - 07:30 PM', faculty: 'Ms. Iyer', capacity: 30, studentCount: 15, performance: 65 },
];

export const dummyAutomations: Automation[] = [
  { id: 'a1', name: 'New Enquiry Response', trigger: 'New Enquiry', action: 'Auto WhatsApp + SMS', status: 'Active', timesFired: 145 },
  { id: 'a2', name: 'Lead Follow-up', trigger: 'No contact > 24hrs', action: 'Auto AI Call', status: 'Active', timesFired: 32 },
  { id: 'a3', name: 'Fee Reminder (Soft)', trigger: 'Due in 3 days', action: 'Auto WhatsApp', status: 'Active', timesFired: 88 },
  { id: 'a4', name: 'Fee Escalation', trigger: 'Overdue > 7 days', action: 'Auto AI Call', status: 'Active', timesFired: 12 },
  { id: 'a5', name: 'Absentee Alert', trigger: 'Student Absent', action: 'Auto Parent SMS', status: 'Active', timesFired: 210 },
  { id: 'a6', name: 'Chronic Absentee', trigger: 'Absent 3 days', action: 'Auto Parent Call', status: 'Active', timesFired: 8 },
];

export const dummyAIActivities: AIActivity[] = [
  { id: 'act1', text: 'AI called Rahul Sharma — Picked Up — Fee Reminder Sent', time: '2 mins ago' },
  { id: 'act2', text: 'AI auto-replied to Instagram DM from @sneha_g', time: '15 mins ago' },
  { id: 'act3', text: 'WhatsApp Welcome Kit sent to Ananya Verma', time: '1 hour ago' },
  { id: 'act4', text: 'AI scheduled follow-up call for Vikram Singh', time: '3 hours ago' },
];
