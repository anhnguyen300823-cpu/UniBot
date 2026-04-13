import { create } from 'zustand';

export type OCRStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error';

interface OCRState {
  status: OCRStatus;
  result: any | null;
  setStatus: (status: OCRStatus) => void;
  uploadAndProcess: () => Promise<void>;
  reset: () => void;
}

export const useOCRStore = create<OCRState>((set) => ({
  status: 'idle',
  result: null,
  setStatus: (status) => set({ status }),
  uploadAndProcess: async () => {
    set({ status: 'uploading' });
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    set({ status: 'processing' });
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    set({ 
      status: 'success', 
      result: { 
        math: 9.0, 
        physics: 8.5, 
        chemistry: 8.0, 
        total: 25.5 
      } 
    });
  },
  reset: () => set({ status: 'idle', result: null }),
}));
