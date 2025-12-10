import { createContext, useContext } from 'react';
import type { Category, Slide, Template } from '../components/types';

export interface AppContextType {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;

  currentPage: string;
  setCurrentPage: (page: string) => void;

  selectedCategory: Category | null;
  setSelectedCategory: (cat: Category | null) => void;

  selectedTemplate: Template | null;
  selectTemplate: (template: Template) => void;

  slides: Slide[];
  setSlides: (slides: Slide[]) => void;

  activeSlide: Slide | null;
  setActiveSlide: (slide: Slide | null) => void;

  updateSlide: (slideId: string, fieldName: string, value: string) => void;

  reorderSlides: (startIndex: number, endIndex: number) => void;

  isGenerating: boolean;
  setIsGenerating: (val: boolean) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function useAppContext(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
