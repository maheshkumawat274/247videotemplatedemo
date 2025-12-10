// Video Card
import { motion } from "framer-motion";
import { useState } from "react";
import { useAppContext } from "../../context/AppContextValue";
import type { Template } from "../types";

export const VideoCard = ({ template, index }: { template: Template; index: number }) => {
            const { darkMode, selectTemplate } = useAppContext();
            const [isHovered, setIsHovered] = useState(false);
            
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    onHoverStart={() => setIsHovered(true)}
                    onHoverEnd={() => setIsHovered(false)}
                    className={`group cursor-pointer rounded-2xl overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'} shadow-lg hover:shadow-2xl transition-all duration-500`}
                    onClick={() => selectTemplate(template)}
                >
                    <div className="relative aspect-video overflow-hidden">
                        <motion.img
                            src={template.thumbnail}
                            alt={template.name}
                            className="w-full h-full object-cover"
                            animate={{ scale: isHovered ? 1.1 : 1 }}
                            transition={{ duration: 0.6 }}
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
                        
                        {template.premium && (
                            <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-xs font-semibold text-white">
                                Premium
                            </div>
                        )}
                        
                        <div className="absolute top-3 right-3 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white">
                            {template.duration}
                        </div>
                        
                        <motion.div
                            className="absolute inset-0 flex items-center justify-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isHovered ? 1 : 0 }}
                        >
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-xl"
                            >
                                <span className="text-2xl ml-1">▶</span>
                            </motion.div>
                        </motion.div>
                        
                        <motion.div
                            className="absolute bottom-4 left-4 right-4"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
                        >
                            <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg transition-shadow">
                                Customize Now
                            </button>
                        </motion.div>
                    </div>
                    
                    <div className="p-4">
                        <h3 className={`font-semibold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {template.name}
                        </h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} capitalize`}>
                            {template.category}
                        </p>
                    </div>
                </motion.div>
            );
        };