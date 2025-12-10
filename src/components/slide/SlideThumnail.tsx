import { useAppContext } from "../../context/AppContextValue";
import { motion } from "framer-motion";

import type { Slide } from "../types";
import type { DragEvent } from "react";

export const SlideThumbnail = ({
  slide,
  index = 0,
  isActive = false,
  onSelect,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragging = false,
}: {
  slide: Slide;
  index?: number;
  isActive?: boolean;
  onSelect?: (slide: Slide) => void;

  // HTML Drag Events (CORRECT)
  onDragStart?: (e: DragEvent<HTMLDivElement>, index: number) => void;
  onDragOver?: (e: DragEvent<HTMLDivElement>) => void;
  onDrop?: (e: DragEvent<HTMLDivElement>, index: number) => void;
  onDragEnd?: (e: DragEvent<HTMLDivElement>) => void;

  isDragging?: boolean;
}) => {
  const { darkMode } = useAppContext();

  const getSlideIcon = (type: string) => {
    switch (type) {
      case "intro":
        return "🎬";
      case "names":
        return "💑";
      case "event":
        return "📅";
      case "closing":
        return "🙏";
      default:
        return "📄";
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0, scale: isDragging ? 1.02 : 1 }}
      transition={{ delay: index * 0.05 }}

      // 👍 Correct: react HTML drag events allowed with motion.div
      draggable
      onDragStart={(e) => onDragStart?.(e as unknown as DragEvent<HTMLDivElement>, index)}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOver?.(e);
      }}
      onDrop={(e) => onDrop?.(e as unknown as DragEvent<HTMLDivElement>, index)}
      onDragEnd={(e) => onDragEnd?.(e as unknown as DragEvent<HTMLDivElement>)}

      onClick={() => onSelect?.(slide)}
      className={`cursor-pointer p-3 rounded-xl mb-2 transition-all duration-200 border-2 ${
        isActive
          ? "border-purple-500 bg-purple-500/10"
          : `${
              darkMode
                ? "border-gray-700 hover:border-gray-600"
                : "border-gray-200 hover:border-gray-300"
            } ${darkMode ? "bg-gray-800/50" : "bg-white"}`
      } ${isDragging ? "slide-dragging" : ""}`}
    >
      <div className="flex items-center gap-3">
        <div className="drag-handle text-gray-400 hover:text-gray-300">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 8h16M4 16h16"
            />
          </svg>
        </div>

        <div
          className={`w-10 h-10 rounded-lg ${
            isActive ? "bg-purple-500" : "bg-gradient-to-br from-purple-600 to-pink-600"
          } flex items-center justify-center text-lg`}
        >
          {getSlideIcon(slide.type)}
        </div>

        <div className="flex-1 min-w-0">
          <p
            className={`font-medium text-sm truncate ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {slide.title}
          </p>
          <p
            className={`text-xs ${
              darkMode ? "text-gray-500" : "text-gray-400"
            } capitalize`}
          >
            {slide.type}
          </p>
        </div>

        <span className={`text-xs ${darkMode ? "text-gray-600" : "text-gray-400"}`}>
          {index + 1}
        </span>
      </div>
    </motion.div>
  );
};
