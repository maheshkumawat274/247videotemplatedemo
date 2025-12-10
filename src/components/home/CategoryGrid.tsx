// Category Grid
import { motion } from "framer-motion";
import { useAppContext } from "../../context/AppContextValue";
import { categories } from "../types/Data";
import type { Category } from "../types";

export const CategoryGrid = () => {
    const { darkMode, setSelectedCategory, setCurrentPage } = useAppContext();

    const handleCategoryClick = (category: Category) => {
        setSelectedCategory(category);
        setCurrentPage('templates');
    };
            
            return (
                <section className="py-20 px-4">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <h2 className={`text-4xl font-display font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                Browse by Category
                            </h2>
                            <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                Find the perfect template for your special occasion
                            </p>
                        </motion.div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                            {categories.map((category, index) => (
                                <motion.div
                                    key={category.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    onClick={() => handleCategoryClick(category)}
                                    className={`cursor-pointer rounded-2xl p-6 ${darkMode ? 'bg-gray-800/50 hover:bg-gray-800' : 'bg-gray-50 hover:bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'} transition-all duration-300 group`}
                                >
                                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                                        {category.icon}
                                    </div>
                                    <h3 className={`font-semibold text-lg mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        {category.name}
                                    </h3>
                                    <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                                        {category.count} Templates
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            );
        };