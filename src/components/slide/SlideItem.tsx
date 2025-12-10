import type { Slide } from '../types';

export const SlideItem = ({ slide }: { slide: Slide }) => {
    const getSlideIcon = (type: string) => {
        switch(type) {
            case 'intro': return '🎬';
            case 'names': return '💑';
            case 'event': return '📅';
            case 'closing': return '🙏';
            default: return '📄';
        }
    };

    const content = slide.fields.headline ?? slide.fields.subtext ?? slide.title;

    return (
        <div className="mb-2 cursor-move">
            <div className="flex items-center p-2 bg-white dark:bg-gray-800 rounded-lg shadow">
                <div className="w-16 h-10 flex items-center justify-center rounded mr-3 text-2xl">
                    {getSlideIcon(slide.type)}
                </div>
                <div>
                    <p className="font-medium">{content}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{slide.type}</p>
                </div>
            </div>
        </div>
    );
};