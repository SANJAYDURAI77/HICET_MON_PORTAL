
import { StudentData } from './types';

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

export const AIML_STUDENTS: StudentData[] = AIML_STUDENT_NAMES.map((name, i) => {
  const risk = Math.floor(Math.random() * 100);
  return {
    id: `aiml-s-${i}`,
    rollNo: `21AI${(i + 101).toString().padStart(3, '0')}`,
    name: name,
    department: 'AIML',
    marks: Math.floor(Math.random() * (95 - 40) + 40),
    attendance: Math.floor(Math.random() * (100 - 60) + 60),
    riskScore: risk,
    assignedTeacherId: i % 2 === 0 ? 't1' : 't2',
    assignedTeacher: i % 2 === 0 ? 'Dr. Arulmani S.' : 'Prof. Rajesh Kumar',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/\s/g, '')}`,
    currentGPA: parseFloat((Math.random() * (4.0 - 1.5) + 1.5).toFixed(2)),
    lmsEngagement: Math.floor(Math.random() * 40)
  };
});
