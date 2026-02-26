import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WritingTask {
  id: string;
  nameKey: string;
}

export interface ToneOption {
  id: string;
  nameKey: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  taskType: string;
  tone: string;
  input: string;
  output: string;
}

interface WritingState {
  tasks: WritingTask[];
  tones: ToneOption[];
  history: HistoryItem[];
  selectedTask: string;
  selectedTone: string;
  isGenerating: boolean;
  generatedText: string | null;
  setTask: (taskId: string) => void;
  setTone: (toneId: string) => void;
  generate: (input: string, signatureEnabled: boolean) => Promise<string>;
  clearHistory: () => void;
}

export const useWritingStore = create<WritingState>()(
  persist(
    (set, get) => ({
      tasks: [
        { id: 'email_draft', nameKey: 'emailDraft' },
        { id: 'professional_rewrite', nameKey: 'professionalRewrite' },
        { id: 'business_reply', nameKey: 'businessReply' }
      ],
      tones: [
        { id: 'formal', nameKey: 'formal' },
        { id: 'very_formal', nameKey: 'veryFormal' },
        { id: 'concise', nameKey: 'concise' }
      ],
      history: [],
      selectedTask: 'email_draft',
      selectedTone: 'formal',
      isGenerating: false,
      generatedText: null,

      setTask: (taskId) => set({ selectedTask: taskId }),
      setTone: (toneId) => set({ selectedTone: toneId }),
      
      generate: async (input, signatureEnabled) => {
        set({ isGenerating: true });
        
        // Mock API delay
        await new Promise((resolve) => setTimeout(resolve, 2000));
        
        const { selectedTask, selectedTone } = get();
        
        // Mock generation logic
        const mockResponse = `هذا نص عمل احترافي باللغة العربية تم توليده لمحاكاة الرد على: "${input.substring(0, 20)}...".
المهمة: ${selectedTask}
الأسلوب: ${selectedTone}

شكراً لاستخدامكم مساعدنا الذكي.`;

        const newHistoryItem: HistoryItem = {
          id: Math.random().toString(36).substring(7),
          timestamp: Date.now(),
          taskType: selectedTask,
          tone: selectedTone,
          input,
          output: mockResponse
        };

        set((state) => ({
          isGenerating: false,
          generatedText: mockResponse,
          history: [newHistoryItem, ...state.history]
        }));

        return mockResponse;
      },
      
      clearHistory: () => set({ history: [] })
    }),
    {
      name: 'writing-storage'
    }
  )
);
