import React from 'react';
import { SlideEditor } from './SlideEditor';
import { SlideList } from './SlideList';
import { useStore } from '../../store/useStore';
import { createDefaultSlides } from "../../components/types/Data";

export const TemplatePage = () => {
    const { currentTemplate, setSlides } = useStore();
    const [videoSrc, setVideoSrc] = React.useState('');

    React.useEffect(() => {
        if (currentTemplate) {
            // Generate slides dynamically
            const slides = createDefaultSlides(currentTemplate.id);
            setSlides(slides);

            // Generate video url dynamically
            setVideoSrc(`/videos/template-${currentTemplate.id}.mp4`);
        }
    }, [currentTemplate, setSlides]);

    return (
        <div className="container mx-auto p-4">
            <div className="flex flex-col lg:flex-row gap-6">
                <div className="w-full lg:w-1/3">
                    <h2 className="text-2xl font-bold mb-4">{currentTemplate?.name}</h2>

                    <div className="mb-4">
                        <SlideList />
                    </div>

                    <SlideEditor />
                </div>

                <div className="w-full lg:w-2/3">
                    <div className="bg-black rounded-lg overflow-hidden shadow-lg">
                        <video key={videoSrc} className="w-full h-auto" controls>
                            <source src={videoSrc} type="video/mp4" />
                        </video>
                    </div>

                    <div className="mt-4">
                        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg">
                            Generate Video
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
