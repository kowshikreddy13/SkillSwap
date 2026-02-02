
import { GoogleGenAI, Type } from "@google/genai";
import { User } from "../types";

const ai = new GoogleGenAI({ apiKey: (import.meta as any).env.VITE_GEMINI_API_KEY || '' });

export const getIntelligentMatches = async (currentUser: User, availableUsers: User[]) => {
  const prompt = `
    Given a current student user and a list of other students, suggest the top 3 skill swaps.
    
    Current User:
    Name: ${currentUser.name}
    Teaches: ${currentUser.skillsOffered.map(s => s.name).join(', ')}
    Wants to Learn: ${currentUser.skillsWanted.map(s => s.name).join(', ')}

    Available Pool:
    ${availableUsers.map(u => `
      - User ID: ${u.id}, Name: ${u.name}
        Teaches: ${u.skillsOffered.map(s => s.name).join(', ')}
        Wants to Learn: ${u.skillsWanted.map(s => s.name).join(', ')}
    `).join('\n')}

    Analyze the interests and skills to find the most compatible matches where User A can teach User B, and User B can teach User A.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              targetUserId: { type: Type.STRING },
              reason: { type: Type.STRING },
              matchScore: { type: Type.NUMBER },
              swapDescription: { type: Type.STRING }
            },
            required: ['targetUserId', 'reason', 'matchScore', 'swapDescription']
          }
        }
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Match Error:", error);
    return [];
  }
};

export const getSkillRecommendation = async (user: User) => {
  const prompt = `Based on a student who teaches ${user.skillsOffered[0].name} and wants to learn ${user.skillsWanted[0].name}, suggest 5 specific niche skills they might also enjoy exploring. Return as a JSON array of strings.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    return ["Machine Learning", "Pottery", "Photography", "Public Speaking", "Cybersecurity"];
  }
};
