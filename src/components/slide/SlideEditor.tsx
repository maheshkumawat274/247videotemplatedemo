import { useAppContext } from '../../context/AppContextValue';
import { motion } from 'framer-motion';

export const SlideEditor = () => {
    const { darkMode, activeSlide, updateSlide } = useAppContext();

    if (!activeSlide) {
        return (
            <div className={`w-80 h-full flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} border-l ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="text-center p-6">
                    <div className="text-5xl mb-4">👆</div>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Select a slide to edit</p>
                </div>
            </div>
        );
    }

    const renderField = (key: string, value: string) => {
        const isTextArea = key === 'quote' || key === 'message';

        return (
            <div key={key} className="mb-4">
                <label className={`block text-sm font-medium mb-2 capitalize ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                </label>
                {isTextArea ? (
                    <textarea
                        value={value}
                        onChange={(e) => updateSlide(activeSlide.id, key, e.target.value)}
                        rows={3}
                        className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'} focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all`}
                    />
                ) : (
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => updateSlide(activeSlide.id, key, e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'} focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all`}
                    />
                )}
            </div>
        );
    };

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className={`w-80 h-full overflow-hidden flex flex-col ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} border-l ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className={`p-4 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Edit Slide</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{activeSlide.title}</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-4">
                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Slide Title</label>
                    <input type="text" value={activeSlide.title} readOnly className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700 text-gray-400' : 'bg-gray-100 border-gray-200 text-gray-500'}`} />
                </div>
                <div className={`h-px ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} my-4`} />
                {Object.entries(activeSlide.fields).map(([key, value]) => renderField(key, String(value)))}
            </div>
        </motion.div>
    );
};