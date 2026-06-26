
import { GoogleGenAI, Type } from "@google/genai";
import { StudentData, PredictionResult } from "../types";

// Always use named parameters for GoogleGenAI initialization
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function predictStudentRisk(student: StudentData): Promise<PredictionResult> {
  // Fixed property references for the prompt
  const prompt = `Analyze dropout risk for a student at HiCET Engineering:
    Name: ${student.name}
    Dept: ${student.department}
    GPA: ${student.currentGPA}
    Attendance: ${student.attendance}%
    LMS Activity: ${student.lmsEngagement}h/wk
    Assigned Mentor: ${student.assignedTeacher}

    Context: HiCET follows Anna University regulations. Risk is critical if GPA < 2.0 or Attendance < 75%.
    
    Return JSON with: riskScore (0-100), riskLevel (STABLE, WATCHLIST, CRITICAL), primaryDrivers (top 3), explanation, interventionPlan (3 steps).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER },
            riskLevel: { type: Type.STRING },
            primaryDrivers: { type: Type.ARRAY, items: { type: Type.STRING } },
            explanation: { type: Type.STRING },
            interventionPlan: { type: Type.ARRAY, items: { type: Type.STRING } },
          }
        }
      }
    });
    // Use the .text property directly to access the result string
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return {
      riskScore: 50,
      riskLevel: 'WATCHLIST',
      primaryDrivers: ['Data Sync Delay'],
      explanation: 'AI model is recalibrating.',
      interventionPlan: ['Monitor attendance manually']
    };
  }
}

export async function askAssistant(query: string, context: string) {
  const prompt = `You are the HiCET Academic Assistant. Help the student with: ${query}. 
  Context: ${context}. Keep it professional and academic.`;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt
  });
  // Use the .text property directly
  return response.text;
}
