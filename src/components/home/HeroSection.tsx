  // Hero Section
  import { motion } from "framer-motion";
import { useAppContext } from "../../context/AppContextValue";
    export  const HeroSection = () => {
        const { darkMode } = useAppContext();
            
            return (
                <section className="pt-32 pb-20 px-4 relative overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>
                    </div>
                    
                    <div className="max-w-7xl mx-auto text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 text-sm font-medium text-purple-400 mb-6">
                                ✨ Premium Video Invitations
                            </span>
                            <h1 className={`text-5xl md:text-7xl font-display font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                Create Stunning
                                <span className="block bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 bg-clip-text text-transparent">
                                    Video Invitations
                                </span>
                            </h1>
                            <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto mb-10`}>
                                Design beautiful, personalized video invitations for weddings, birthdays, and special events. 
                                Drag, drop, customize, and share in minutes.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <motion.a
                                    href="#templates"
                                    whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(147, 51, 234, 0.3)' }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-lg font-semibold shadow-lg"
                                >
                                    Browse Templates →
                                </motion.a>
                                <motion.a
                                    href="#tempaltes"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`px-8 py-4 ${darkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900'} rounded-full text-lg font-semibold`}
                                >
                                    Watch Demo
                                </motion.a>
                            </div>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
                        >
                            {[
                                { number: '500+', label: 'Templates' },
                                { number: '50K+', label: 'Happy Customers' },
                                { number: '4.9', label: 'Rating' },
                                { number: '24/7', label: 'Support' },
                            ].map((stat, i) => (
                                <div key={i} className="text-center">
                                    <div className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.number}</div>
                                    <div className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </section>
            );
        };