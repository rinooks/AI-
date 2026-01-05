export interface DiagnosisStep {
    id: number;
    question: string;
    subtext: string;
    options: { value: string; label: string }[];
  }
  
  export interface Duty {
    type: 'required' | 'critical';
    title: string;
    desc: string;
  }
  
  export interface DiagnosisResult {
    role: string;
    isHighImpact: boolean;
    duties: Duty[];
    badgeClass: string;
    badgeText: string;
    badgeIcon: string;
  }
  
  export interface QuizItem {
    id: number;
    category: string;
    question: string;
    options: { id: string; text: string }[];
    answer: string;
    explanation: string;
  }
  
  export interface LawLearningItem {
    id: string;
    icon: string;
    title: string;
    summary: string;
    content: string; // HTML string content
  }