import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { AppContext } from './AppContextValue';
import { createDefaultSlides } from '../components/types/Data';
import type { Category, Slide, Template } from '../components/types';

interface ProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: ProviderProps) => {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<string>("home");

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const [slides, setSlides] = useState<Slide[]>([]);
  const [activeSlide, setActiveSlide] = useState<Slide | null>(null);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Dark mode toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Select Template Handler
  const selectTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setSlides(createDefaultSlides(template.id)); // Slide[] type
    setActiveSlide(null);
    setCurrentPage("editor");
  };

  // Slide text change handler
  const updateSlide = (slideId: string, fieldName: string, value: string) => {
    setSlides((prevSlides) =>
      prevSlides.map((slide) =>
        slide.id === slideId
          ? {
              ...slide,
              fields: {
                ...slide.fields,
                [fieldName]: value,
              },
            }
          : slide
      )
    );
  };

  // Drag & Drop reorder
  const reorderSlides = (startIndex: number, endIndex: number) => {
    const newSlides = [...slides];
    const [removed] = newSlides.splice(startIndex, 1);
    newSlides.splice(endIndex, 0, removed);

    // update order numbers
    const updatedSlides = newSlides.map((slide, index) => ({
      ...slide,
      order: index,
    }));

    setSlides(updatedSlides);
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        setDarkMode,
        currentPage,
        setCurrentPage,
        selectedCategory,
        setSelectedCategory,
        selectedTemplate,
        selectTemplate,
        slides,
        setSlides,
        activeSlide,
        setActiveSlide,
        updateSlide,
        reorderSlides,
        isGenerating,
        setIsGenerating,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
