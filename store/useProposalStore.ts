import { create } from 'zustand';
import { Engineer } from '@/types';

interface ProposalStore {
  selectedEngineers: Engineer[];
  addEngineer: (engineer: Engineer) => void;
  removeEngineer: (engineerId: string) => void;
  toggleEngineer: (engineer: Engineer) => void;
  isSelected: (engineerId: string) => boolean;
  clearSelection: () => void;
}

export const useProposalStore = create<ProposalStore>((set, get) => ({
  selectedEngineers: [],
  
  addEngineer: (engineer) => {
    const { selectedEngineers } = get();
    if (!selectedEngineers.find((e) => e.id === engineer.id)) {
      set({ selectedEngineers: [...selectedEngineers, engineer] });
    }
  },
  
  removeEngineer: (engineerId) => {
    set({
      selectedEngineers: get().selectedEngineers.filter((e) => e.id !== engineerId),
    });
  },
  
  toggleEngineer: (engineer) => {
    const { selectedEngineers, isSelected } = get();
    if (isSelected(engineer.id)) {
      set({
        selectedEngineers: selectedEngineers.filter((e) => e.id !== engineer.id),
      });
    } else {
      set({ selectedEngineers: [...selectedEngineers, engineer] });
    }
  },
  
  isSelected: (engineerId) => {
    return get().selectedEngineers.some((e) => e.id === engineerId);
  },
  
  clearSelection: () => {
    set({ selectedEngineers: [] });
  },
}));

