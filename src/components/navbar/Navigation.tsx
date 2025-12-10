import { useContext } from "react";
import { AppContext } from "../../context/AppContextValue";
import { motion } from "framer-motion";
// Navigation
    export  const Navigation = () => {
        const context = useContext(AppContext);
        if (!context) return null; // guard when provider is missing
        const { darkMode, setDarkMode, setCurrentPage } = context;
            
            return (
                <motion.nav 
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    className={`fixed top-0 left-0 right-0 z-50 ${darkMode ? 'bg-gray-900/90' : 'bg-white/90'} backdrop-blur-lg border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <motion.div 
                                className="flex items-center cursor-pointer"
                                whileHover={{ scale: 1.02 }}
                                onClick={() => setCurrentPage('home')}
                            >
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">I</span>
                                </div>
                                <span className={`ml-3 text-xl font-display font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    InviteFlow
                                </span>
                            </motion.div>

                            <div className="hidden md:flex items-center space-x-8">
                                {['Templates', 'Pricing', 'About'].map((item) => (
                                    <motion.a
                                        key={item}
                                        href="#"
                                        className={`text-sm font-medium ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
                                        whileHover={{ y: -2 }}
                                    >
                                        {item}
                                    </motion.a>
                                ))}
                            </div>

                            <div className="flex items-center space-x-4">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setDarkMode(!darkMode)}
                                    className={`p-2 rounded-full ${darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-gray-600'}`}
                                >
                                    {darkMode ? '☀️' : '🌙'}
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-medium"
                                >
                                    Get Started
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </motion.nav>
            );
        };
