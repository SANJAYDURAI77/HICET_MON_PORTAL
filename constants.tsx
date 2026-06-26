
import { StudentData, TeacherProfile, Course, Doubt } from './types';

export const MOCK_TEACHERS: TeacherProfile[] = [
  {
    id: 't1',
    name: 'Dr. Arulmani S.',
    age: 45,
    experience: 18,
    skills: ['Machine Learning', 'Cloud Computing', 'Data Structures'],
    department: 'AIML',
    email: 'arulmani.s@hicet.ac.in',
    phone: '+91 98450 12345',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher1'
  },
  {
    id: 't2',
    name: 'Prof. Rajesh Kumar',
    age: 38,
    experience: 12,
    skills: ['Embedded Systems', 'IoT', 'VLSI Design'],
    department: 'AIML',
    email: 'rajesh.k@hicet.ac.in',
    phone: '+91 98450 67890',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher2'
  }
];

const AIML_STUDENT_NAMES = [
  "ABHIJITH S", "ABINESHKUMAR R", "ABISHEK S", "AHILESH I", "AJAY V V", "AKSHIYA S R",
  "AMAL NAVEETH", "ANTO SHARABOVA A", "ARASI A", "AVANTHIKAA G K", "BRIJESHKUMAR V",
  "DHANARAJ D", "DINESH K", "FAWAD JALEEL C", "HARIHARAPANDI S", "JAI KISHORE S",
  "JAYASIMHAN V T", "JEEVAPRIYA B L", "JEROLIN SANCHANA S", "KAVIYA N", "LATHESHWARAN",
  "MADHAN P", "MADHU PRIYADHARSHINI S", "MALINI", "MANSHA S", "MATHAN A",
  "MOHAMED SHAFIQUR RAHMAN", "MOHAMED YOUNUS J", "MOHAMMAD TAWFEEQ", "MOHMMED SHAHEEN U P",
  "MOIDEEN MUBEEN", "NAREN A", "NAVEEN R", "NAVEENKUMAR", "NIGALRAJ R", "NISHA P",
  "NITHIN NS", "NITHISH R", "PARTHASARATHI R", "RAGAVAN A", "RAJA PRIYAN R",
  "RAKSHAAK S T", "RANJITHKUMAR S", "ROHIT SARATHY SS", "ROHITH S", "RUTHRAN V",
  "SAKTHI P", "SANJAY D", "SANJAY KRISHNA S", "SRI BALAJI B", "SUBHASRI C",
  "SURYA S V", "SWATHI R", "TANUJA K", "THARUN K", "THIRUMALAI E", "THIRUMALAI M",
  "UDHAYA KUMAR R", "VIKASH M", "VINEESH G", "VISHNU S", "VISHWA R", "YUVARAJ R"
];

export const MOCK_STUDENTS: StudentData[] = AIML_STUDENT_NAMES.map((name, i) => ({
  id: `s-${i}`,
  rollNo: `21AI${(i + 101).toString().padStart(3, '0')}`,
  name: name,
  department: 'Artificial Intelligence & Machine Learning',
  marks: Math.floor(Math.random() * (98 - 45) + 45),
  attendance: Math.floor(Math.random() * (100 - 65) + 65),
  riskScore: Math.floor(Math.random() * 100),
  assignedTeacherId: i % 2 === 0 ? 't1' : 't2',
  assignedTeacher: i % 2 === 0 ? 'Dr. Arulmani S.' : 'Prof. Rajesh Kumar',
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/\s/g, '')}`,
  currentGPA: parseFloat((Math.random() * (4.0 - 1.8) + 1.8).toFixed(2)),
  lmsEngagement: Math.floor(Math.random() * 30),
}));

export const MOCK_COURSES: Course[] = [
  { id: 'c1', title: 'Deep Learning Architectures', instructor: 'Dr. Arulmani', videoUrl: 'RBSGKlAvoiM', department: 'AIML', progress: 45 },
  { id: 'c2', title: 'NLP with Transformers', instructor: 'Prof. Rajesh', videoUrl: '0pAnvS-P9yA', department: 'AIML', progress: 12 },
  { id: 'c3', title: 'Reinforcement Learning', instructor: 'Dr. Kavitha', videoUrl: 'GwIo3gDZUtQ', department: 'AIML', progress: 88 }
];

export const MOCK_DOUBTS: Doubt[] = [
  {
    id: 'd1',
    studentId: 's-0',
    studentName: 'ABHIJITH S',
    rollNo: '21AI101',
    department: 'AIML',
    subject: 'Neural Networks',
    message: 'Can you explain the mathematical derivation of backpropagation in CNNs?',
    timestamp: '2023-11-01 09:15',
    status: 'PENDING'
  }
];
