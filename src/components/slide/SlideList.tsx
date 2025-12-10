import { useState } from "react";
import type { DragEvent } from 'react';
import { useAppContext } from "../../context/AppContextValue";
import { SlideThumbnail } from "./SlideThumnail";

// Slide List with Drag & Drop
export const SlideList = () => {
    const { darkMode, slides, activeSlide, setActiveSlide, reorderSlides } = useAppContext();
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
            
            const handleDragStart = (e: DragEvent<HTMLDivElement>, index: number) => {
                setDraggedIndex(index);
                // guard for legacy/nullable dataTransfer
                if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
            };

            const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
                e.preventDefault();
                if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
            };

            const handleDrop = (e: DragEvent<HTMLDivElement>, dropIndex: number) => {
                e.preventDefault();
                if (draggedIndex !== null && draggedIndex !== dropIndex) {
                    reorderSlides(draggedIndex, dropIndex);
                }
                setDraggedIndex(null);
            };

            const handleDragEnd = () => {
                setDraggedIndex(null);
            };
            
            return (
                <div className={`w-80 h-full overflow-hidden flex flex-col ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} border-r ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                    <div className={`p-4 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Slides</h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Drag to reorder</p>
                    </div>
                    <div className="flex-1 overflow-y-auto p-3">
                        {slides.map((slide, index) => (
                            <SlideThumbnail
                                key={slide.id}
                                slide={slide}
                                index={index}
                                isActive={activeSlide?.id === slide.id}
                                onSelect={setActiveSlide}
                                onDragStart={handleDragStart}
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                onDragEnd={handleDragEnd}
                                isDragging={draggedIndex === index}
                            />
                        ))}
                    </div>
                </div>
            );
        };
