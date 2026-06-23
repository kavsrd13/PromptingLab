export type Step = 
  | 'welcome' 
  | 'module1' 
  | 'module2' 
  | 'module3' 
  | 'module4'
  | 'examples' 
  | 'builder' 
  | 'quiz' 
  | 'graduation';

export interface QuizQuestion {
  id: number;
  question: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  explanation: string;
}

export interface PromptPart {
  id: string;
  type: 'persona' | 'context' | 'task' | 'constraint' | 'advanced';
  label: string;
  text: string;
}
