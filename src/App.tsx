import { useAppContext } from "./context/AppContextValue";
import { Navigation } from "./components/navbar/Navigation";
import { AnimatePresence, motion } from "framer-motion";
import { HomePage } from "./pages/HomePage";
import { EditorPage } from "./pages/EditerPage";

        // Main App
       export const App = () => {
          const { currentPage, darkMode } = useAppContext();
            
            return (
                <div className={`min-h-screen ${darkMode ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'}`}>
                    <Navigation />
                    <AnimatePresence mode="wait">
                        {currentPage === 'home' ? (
                            <motion.div
                                key="home"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <HomePage />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="editor"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <EditorPage />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            );
        };