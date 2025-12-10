import { Footer } from "../components/footer/Footer";
import { CategoryGrid } from "../components/home/CategoryGrid";
import { HeroSection } from "../components/home/HeroSection";
import { TemplateGrid } from "../components/slide/TemplateGrid";

// Home Page
      export  const HomePage = () => {
            return (
                <div>
                    <HeroSection />
                    <CategoryGrid />
                    <TemplateGrid />
                    <Footer />
                </div>
            );
        };