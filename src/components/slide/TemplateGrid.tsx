import { useAppContext } from "../../context/AppContextValue";
 import { motion } from "framer-motion";
import { VideoCard } from "../home/VideoCard";
import { templates } from "../types/Data";
        // Template Grid
       export const TemplateGrid = () => {
          const { darkMode, selectedCategory } = useAppContext();
            
            const filteredTemplates = selectedCategory 
                ? templates.filter(t => t.category === selectedCategory.id)
                : templates;
            
            return (
                <section id="templates" className="py-20 px-4">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <h2 className={`text-4xl font-display font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {selectedCategory ? `${selectedCategory.name} Templates` : 'Featured Templates'}
                            </h2>
                            <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                Click any template to start customizing
                            </p>
                        </motion.div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredTemplates.map((template, index) => (
                                <VideoCard key={template.id} template={template} index={index} />
                            ))}
                        </div>
                    </div>
                </section>
            );
        };