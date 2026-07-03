import { ContactSection } from "../../components/ContactSection";
import { HeroSection } from '../../components/HeroSection';
import "./styles.scss";

export function HomePage() {
  return (
    <main className="app-shell">
      <HeroSection />
      <ContactSection />
    </main>
  );
}