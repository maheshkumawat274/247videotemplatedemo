import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContextValue";
import { AnimatePresence, motion } from "framer-motion";
// Video Preview
      export const VideoPreview = () => {
          const { darkMode, slides, activeSlide, selectedTemplate } = useAppContext();
            const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
            const [isPlaying, setIsPlaying] = useState(false);
            
            const currentSlide = activeSlide || slides[currentSlideIndex];
            
           useEffect(() => {
               let interval: ReturnType<typeof setInterval>;
           
               if (isPlaying) {
                   interval = setInterval(() => {
                       setCurrentSlideIndex(prev => (prev + 1) % slides.length);
                   }, 3000);
               }
           
               return () => clearInterval(interval);
           }, [isPlaying, slides.length]);
           
            
            const renderSlideContent = () => {
                if (!currentSlide) return null;
                
                switch(currentSlide.type) {
                    case 'intro':
                        return (
                            <div className="text-center">
                                <motion.h2 
                                    key={currentSlide.fields.headline}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
                                >
                                    {currentSlide.fields.headline}
                                </motion.h2>
                                <motion.p 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-xl text-white/80"
                                >
                                    {currentSlide.fields.subtext}
                                </motion.p>
                            </div>
                        );
                    case 'names':
                        return (
                            <div className="text-center">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex items-center justify-center gap-6 mb-6"
                                >
                                    <span className="text-4xl md:text-5xl font-display text-white">{currentSlide.fields.name1}</span>
                                    <span className="text-3xl text-pink-400">❤</span>
                                    <span className="text-4xl md:text-5xl font-display text-white">{currentSlide.fields.name2}</span>
                                </motion.div>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-lg text-white/70 italic"
                                >
                                    "{currentSlide.fields.quote}"
                                </motion.p>
                            </div>
                        );
                    case 'event':
                        return (
                            <div className="text-center">
                                <motion.h3
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-3xl md:text-4xl font-display text-white mb-6"
                                >
                                    {currentSlide.title}
                                </motion.h3>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="space-y-3"
                                >
                                    <p className="text-xl text-white flex items-center justify-center gap-2">
                                        <span>📅</span> {currentSlide.fields.date}
                                    </p>
                                    <p className="text-xl text-white flex items-center justify-center gap-2">
                                        <span>🕐</span> {currentSlide.fields.time}
                                    </p>
                                    <p className="text-lg text-white/80 flex items-center justify-center gap-2">
                                        <span>📍</span> {currentSlide.fields.venue}
                                    </p>
                                </motion.div>
                            </div>
                        );
                    case 'closing':
                        return (
                            <div className="text-center">
                                <motion.h3
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-3xl md:text-4xl font-display text-white mb-6"
                                >
                                    {currentSlide.title}
                                </motion.h3>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-lg text-white/80 mb-4"
                                >
                                    {currentSlide.fields.message}
                                </motion.p>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-white"
                                >
                                    📞 {currentSlide.fields.contact}
                                </motion.p>
                            </div>
                        );
                    default:
                        return null;
                }
            };
            
            return (
                <div className="flex-1 flex flex-col items-center justify-center p-6">
                    <div className="w-full max-w-2xl">
                        <motion.div 
                            className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <img 
                                src={selectedTemplate?.thumbnail}
                                alt="Video background"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/50"></div>
                            <div className="absolute inset-0 flex items-center justify-center p-8">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentSlide?.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {renderSlideContent()}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                            
                            {/* Progress bar */}
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                                <motion.div 
                                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${((currentSlideIndex + 1) / slides.length) * 100}%` }}
                                />
                            </div>
                        </motion.div>
                        
                        {/* Controls */}
                        <div className="flex items-center justify-center gap-4 mt-6">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setCurrentSlideIndex(prev => Math.max(0, prev - 1))}
                                className={`p-3 rounded-full ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                            </motion.button>
                            
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="p-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                            >
                                {isPlaying ? (
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                )}
                            </motion.button>
                            
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setCurrentSlideIndex(prev => Math.min(slides.length - 1, prev + 1))}
                                className={`p-3 rounded-full ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </motion.button>
                        </div>
                        
                        <p className={`text-center mt-3 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                            Slide {currentSlideIndex + 1} of {slides.length}
                        </p>
                    </div>
                </div>
            );
        };