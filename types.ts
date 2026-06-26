
export enum Role {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT'
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar_url?: string;
}

export interface StudentData {
  id: string;
  rollNo: string;
  name: string;
  department: string;
  marks: number;
  attendance: number;
  riskScore: number;
  assignedTeacherId: string;
  avatar: string;
  currentGPA: number;
  lmsEngagement: number;
  assignedTeacher?: string;
}

export interface TeacherProfile {
  id: string;
  name: string;
  age: number;
  experience: number;
  skills: string[];
  department: string;
  email: string;
  phone: string;
  avatar: string;
}

// Fix: Added missing Course interface definition to resolve import errors in other files
export interface Course {
  id: string;
  title: string;
  instructor: string;
  videoUrl: string;
  department: string;
  progress: number;
}

export interface PredictionResult {
  riskScore: number;
  riskLevel: 'STABLE' | 'WATCHLIST' | 'CRITICAL';
  primaryDrivers: string[];
  explanation: string;
  interventionPlan: string[];
}

export interface Doubt {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  department: string;
  subject: string;
  message: string;
  timestamp: string;
  reply?: string;
  status: 'PENDING' | 'RESOLVED';
}
