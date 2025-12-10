
import { useAppContext } from "../../context/AppContextValue";

// Footer
       export const Footer = () => {
            const { darkMode } = useAppContext();
            
            return (
                <footer className={`py-16 px-4 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                            <div>
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                                        <span className="text-white font-bold text-xl">I</span>
                                    </div>
                                    <span className={`ml-3 text-xl font-display font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        InviteFlow
                                    </span>
                                </div>
                                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                                    Create stunning video invitations for every occasion. Easy, beautiful, memorable.
                                </p>
                            </div>
                            
                            {[
                                { title: 'Templates', links: ['Wedding', 'Birthday', 'Party', 'Corporate'] },
                                { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
                                { title: 'Support', links: ['Help Center', 'Privacy', 'Terms', 'FAQ'] },
                            ].map((section, i) => (
                                <div key={i}>
                                    <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                        {section.title}
                                    </h4>
                                    <ul className="space-y-2">
                                        {section.links.map((link, j) => (
                                            <li key={j}>
                                                <a href="#" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}>
                                                    {link}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        
                        <div className={`mt-12 pt-8 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} text-center`}>
                            <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                © 2024 InviteFlow. All rights reserved.
                            </p>
                        </div>
                    </div>
                </footer>
            );
        };
