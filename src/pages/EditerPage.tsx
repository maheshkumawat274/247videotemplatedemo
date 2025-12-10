import { useState } from "react";
import {AnimatePresence, motion} from "framer-motion";
import { GenerateVideoModal } from "../components/video/videomodal";
import { SlideList } from "../components/slide/SlideList";
import { VideoPreview } from "../components/video/VideoPreview";
import { SlideEditor } from "../components/slide/SlideEditor";
import { useAppContext } from "../context/AppContextValue";
 // Editor Page
      export const EditorPage = () => {
          const { darkMode, setCurrentPage, selectedTemplate, setIsGenerating } = useAppContext();
            const [showModal, setShowModal] = useState(false);
            
            const handleGenerate = () => {
                setShowModal(true);
                setIsGenerating(true);
            };
            
            return (
                <div className={`min-h-screen pt-16 ${darkMode ? 'bg-gray-950' : 'bg-gray-100'}`}>
                    {/* Header */}
                    <div className={`h-16 flex items-center justify-between px-6 ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border-b`}>
                        <div className="flex items-center gap-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setCurrentPage('home')}
                                className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                            </motion.button>
                            <div>
                                <h1 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {selectedTemplate?.name}
                                </h1>
                                <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                    Editing • {selectedTemplate?.duration}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`px-4 py-2 rounded-xl ${darkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900'} font-medium`}
                            >
                                Preview
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleGenerate}
                                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium flex items-center gap-2"
                            >
                                <span>Generate Video</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                            </motion.button>
                        </div>
                    </div>
                    
                    {/* Editor Content */}
                    <div className="flex h-[calc(100vh-8rem)]">
                        <SlideList />
                        <VideoPreview />
                        <SlideEditor />
                    </div>
                    
                    <AnimatePresence>
                        {showModal && (
                            <GenerateVideoModal isOpen={showModal} onClose={() => setShowModal(false)} />
                        )}
                    </AnimatePresence>
                </div>
            );
        };