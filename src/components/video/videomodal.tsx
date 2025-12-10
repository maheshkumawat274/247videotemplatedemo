import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContextValue";
import {motion} from "framer-motion";
// Generate Video Modal
    export  const GenerateVideoModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
        const { darkMode, isGenerating, setIsGenerating } = useAppContext();
            const [progress, setProgress] = useState(0);
            const [status, setStatus] = useState('preparing');
            
            useEffect(() => {
                if (isGenerating) {
                    const stages = [
                        { progress: 20, status: 'Processing slides...' },
                        { progress: 40, status: 'Rendering animations...' },
                        { progress: 60, status: 'Adding transitions...' },
                        { progress: 80, status: 'Encoding video...' },
                        { progress: 100, status: 'Complete!' },
                    ];
                    
                    let currentStage = 0;
                    const interval = setInterval(() => {
                        if (currentStage < stages.length) {
                            setProgress(stages[currentStage].progress);
                            setStatus(stages[currentStage].status);
                            currentStage++;
                        } else {
                            clearInterval(interval);
                            setIsGenerating(false);
                        }
                    }, 1500);
                    
                    return () => clearInterval(interval);
                }
            }, [isGenerating]);
            
            if (!isOpen) return null;
            
            return (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className={`w-full max-w-md p-8 rounded-3xl ${darkMode ? 'bg-gray-900' : 'bg-white'} shadow-2xl`}
                    >
                        <div className="text-center">
                            {progress < 100 ? (
                                <>
                                    <div className="w-20 h-20 mx-auto mb-6 relative">
                                        <svg className="w-20 h-20 transform -rotate-90">
                                            <circle
                                                cx="40" cy="40" r="35"
                                                fill="none"
                                                stroke={darkMode ? '#374151' : '#e5e7eb'}
                                                strokeWidth="6"
                                            />
                                            <circle
                                                cx="40" cy="40" r="35"
                                                fill="none"
                                                stroke="url(#gradient)"
                                                strokeWidth="6"
                                                strokeLinecap="round"
                                                strokeDasharray={220}
                                                strokeDashoffset={220 - (220 * progress) / 100}
                                            />
                                            <defs>
                                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="#8B5CF6" />
                                                    <stop offset="100%" stopColor="#EC4899" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                        <span className={`absolute inset-0 flex items-center justify-center text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                            {progress}%
                                        </span>
                                    </div>
                                    <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Generating Your Video
                                    </h3>
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        {status}
                                    </p>
                                </>
                            ) : (
                                <>
                                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Video Ready!
                                    </h3>
                                    <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                        Your invitation video has been generated successfully.
                                    </p>
                                    <div className="flex gap-3">
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium"
                                        >
                                            Download MP4
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={onClose}
                                            className={`flex-1 py-3 ${darkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900'} rounded-xl font-medium`}
                                        >
                                            Close
                                        </motion.button>
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            );
        };