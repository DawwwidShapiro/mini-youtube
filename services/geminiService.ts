
import { GoogleGenAI, Type } from "@google/genai";
import type { Task, Event, Goal } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Using a mock response.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const suggestionSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A short, actionable title for the suggested task (e.g., 'Draft project outline').",
    },
    description: {
      type: Type.STRING,
      description: "A brief explanation of why this task is being suggested and what it entails.",
    },
  },
  required: ["title", "description"],
};

export const getSuggestion = async (
  tasks: Task[],
  events: Event[],
  goals: Goal[]
): Promise<{ title: string; description: string }> => {
  if (!process.env.API_KEY) {
    // Mock response for development when API key is not available
    return new Promise(resolve => setTimeout(() => resolve({
      title: "Review Q3 Marketing Plan",
      description: "Based on your goal to 'Increase market share', reviewing the marketing plan is a crucial next step."
    }), 1500));
  }

  const plannerContext = `
    Here is my current plan for the day:

    My Goals:
    ${goals.length > 0 ? goals.map(g => `- ${g.title} (Deadline: ${g.deadline}): ${g.description}`).join('\n') : 'No goals set.'}

    My Events:
    ${events.length > 0 ? events.map(e => `- ${e.title} at ${e.time}: ${e.description}`).join('\n') : 'No events scheduled.'}

    My Tasks:
    ${tasks.length > 0 ? tasks.map(t => `- [${t.completed ? 'x' : ' '}] ${t.title}: ${t.description}`).join('\n') : 'No tasks listed.'}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the following daily plan, suggest one single, highly relevant, and actionable new task that would help me be more productive or get closer to my goals. The task should not be something already on my list. Provide a concise title and a brief description. ${plannerContext}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: suggestionSchema,
        temperature: 0.8,
      },
    });

    const text = response.text.trim();
    const suggestion = JSON.parse(text);

    if (suggestion && suggestion.title && suggestion.description) {
      return suggestion;
    } else {
      throw new Error("Invalid suggestion format from API");
    }
  } catch (error) {
    console.error("Error fetching suggestion from Gemini API:", error);
    throw new Error("Failed to get a suggestion. The AI might be resting. Please try again later.");
  }
};
