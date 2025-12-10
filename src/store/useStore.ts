// Zustand Store
import { create } from 'zustand';
import type { Template, Slide } from '../components/types';

export type StoreState = {
    currentTemplate: Template | null;
    setCurrentTemplate: (template: Template) => void;
    slides: Slide[];
    setSlides: (slides: Slide[]) => void;
    reorderSlides: (startIndex: number, endIndex: number) => void;
};

export const useStore = create<StoreState>((set: (partial: Partial<StoreState> | ((state: StoreState) => Partial<StoreState>)) => void) => ({
    currentTemplate: null,
    setCurrentTemplate: (template: Template) => set({ currentTemplate: template }),
    slides: [],
    setSlides: (slides: Slide[]) => set({ slides }),
    reorderSlides: (startIndex: number, endIndex: number) => {
        set((state: StoreState) => {
            const result = Array.from(state.slides);
            const [removed] = result.splice(startIndex, 1);
            result.splice(endIndex, 0, removed);
            return { slides: result };
        });
    },
}));