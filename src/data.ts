import { QuizQuestion, PromptPart } from './types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "When structuring an Anthropic Claude prompt, what is highly recommended?",
    options: [
      { id: "a", text: "Keeping it under 21 words.", isCorrect: false },
      { id: "b", text: "Using XML tags like <context> to separate sections.", isCorrect: true },
      { id: "c", text: "Asking it to search Google.", isCorrect: false },
    ],
    explanation: "Claude excels at processing structured documents and layouts using explicit XML-style text boxes."
  },
  {
    id: 2,
    question: "What is 'Prompt Chaining'?",
    options: [
      { id: "a", text: "Using the output of one prompt as the input for the next.", isCorrect: true },
      { id: "b", text: "Writing a prompt with no punctuation.", isCorrect: false },
      { id: "c", text: "Pasting multiple files into the chat at once.", isCorrect: false },
    ],
    explanation: "Chaining allows you to break complex, multi-step tasks into smaller, manageable prompts for better accuracy."
  },
  {
    id: 3,
    question: "What is the 21-Word Rule for Google Gemini?",
    options: [
      { id: "a", text: "You cannot write prompts longer than 21 words.", isCorrect: false },
      { id: "b", text: "The most successful prompts average around 21 words, so keep it clear and simple.", isCorrect: true },
      { id: "c", text: "Gemini responds in exactly 21 words.", isCorrect: false },
    ],
    explanation: "Google's data shows that while avoiding overly short prompts is key, the most successful ones hover around a concise 21 words."
  },
  {
    id: 4,
    question: "Which of the following represents 'Focusing on the Positive'?",
    options: [
      { id: "a", text: "Do not make it sound salesy.", isCorrect: false },
      { id: "b", text: "Write in a professional, objective, and consultative tone.", isCorrect: true },
      { id: "c", text: "Avoid all jargon.", isCorrect: false },
    ],
    explanation: "Telling the AI entirely what to DO yields much better results than listing negative constraints."
  },
  {
    id: 5,
    question: "According to the 'Capable Intern' framework, what does the AI lack the most?",
    options: [
      { id: "a", text: "General facts", isCorrect: false },
      { id: "b", text: "Office context and specific project history.", isCorrect: true },
      { id: "c", text: "Speed and eagerness", isCorrect: false },
    ],
    explanation: "While models know general trivia, they do not inherently know your internal company rules or project specifics."
  },
  {
    id: 6,
    question: "Why is it important to use strong action verbs in your prompts?",
    options: [
      { id: "a", text: "Because AI only understands verbs.", isCorrect: false },
      { id: "b", text: "To clearly define the Task so there is no ambiguity (e.g., Draft, Summarize).", isCorrect: true },
      { id: "c", text: "To make the prompt sound more professional.", isCorrect: false },
    ],
    explanation: "Strong action verbs clearly define the exactly what the AI should produce, leaving no room for misinterpretation."
  },
  {
    id: 7,
    question: "When using Google Gemini for research, how should you approach 'Split-Step Fact Checking'?",
    options: [
      { id: "a", text: "Ask the model to search the entire internet first.", isCorrect: false },
      { id: "b", text: "Verify if information exists in attached files first, then ask for a summary.", isCorrect: true },
      { id: "c", text: "Fact-checking is fully automated and doesn't require specific prompting.", isCorrect: false },
    ],
    explanation: "Splitting the steps prevents the AI from guessing. Verifying the facts first ensures the subsequent summary is based only on accurate data."
  },
  {
    id: 8,
    question: "What is the primary purpose of the 'Constraints' section in the 4-part framework?",
    options: [
      { id: "a", text: "To set strict limits on length, formatting, and style.", isCorrect: true },
      { id: "b", text: "To limit the AI's processing power.", isCorrect: false },
      { id: "c", text: "To prevent the AI from adopting a Persona.", isCorrect: false },
    ],
    explanation: "Constraints set the boundaries for the output, such as 'Keep it under 150 words', preventing unnecessarily long or poorly formatted answers."
  },
  {
    id: 9,
    question: "How can you effectively use ChatGPT or Copilot to improve your prompting skills?",
    options: [
      { id: "a", text: "By asking it to write its own constraints automatically.", isCorrect: false },
      { id: "b", text: "By starting your prompt with 'Make this a power prompt: [Your basic idea]'.", isCorrect: true },
      { id: "c", text: "By telling it to ignore all previous instructions.", isCorrect: false },
    ],
    explanation: "The 'Power Prompt' technique asks the conversational AI to analyze your query and suggest a much stronger, structured version for you to use."
  },
  {
    id: 10,
    question: "In the 4-part structure, what does the 'Context' provide?",
    options: [
      { id: "a", text: "The tone of voice the AI should use.", isCorrect: false },
      { id: "b", text: "The strict formatting rules.", isCorrect: false },
      { id: "c", text: "The background details, data, or files the AI needs to work with.", isCorrect: true },
    ],
    explanation: "Context supplies the specific background information needed so the AI has the necessary resources to complete the task."
  }
];

export const promptParts: PromptPart[] = [
  { id: 'p1', type: 'persona', label: 'Senior Marketer', text: 'Act as a Senior Product Marketer. ' },
  { id: 'p2', type: 'persona', label: 'Support Rep', text: 'Act as a friendly Customer Support Representative. ' },
  { id: 'c1', type: 'context', label: 'Launch Delay', text: 'Our new app launch has been delayed by 2 weeks due to bug fixes. ' },
  { id: 'c2', type: 'context', label: 'New Feature', text: 'We just released a dark mode feature that users requested. ' },
  { id: 't1', type: 'task', label: 'Draft Email', text: 'Draft an email to our active users explaining this. ' },
  { id: 't2', type: 'task', label: 'Write Tweet', text: 'Write a promotional tweet for our social media. ' },
  { id: 'res1', type: 'constraint', label: '< 100 Words', text: 'Keep it under 100 words. ' },
  { id: 'res2', type: 'constraint', label: 'No Jargon', text: 'Use simple language with no technical jargon. ' },
  { id: 'adv1', type: 'advanced', label: 'Few-Shot Example', text: '\n\n<example>\n"Hey everyone! Dark mode is finally here. Head to settings to try it."\n</example>' },
  { id: 'adv2', type: 'advanced', label: 'Chain of Thought', text: 'Before drafting, list out your reasoning step-by-step. ' },
];
