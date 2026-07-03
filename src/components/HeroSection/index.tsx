import { Header } from "../Header";
import { StatsSection } from '../StatsSection';
import { propertyDetails } from '../../data/propertyLandingData';
import './styles.scss';

export function HeroSection() {
  return (
    <section className="property-hero" aria-labelledby="property-title">
      <img
        className="property-hero__image"
        src={propertyDetails.heroImage.src}
        alt={propertyDetails.heroImage.alt}
      />
      <div className="property-hero__wash" aria-hidden="true" />

      <Header />

      <div className="property-title-block">
        <h1 id="property-title">{propertyDetails.title}</h1>
        <p>{propertyDetails.location}</p>
      </div>

      <StatsSection />
    </section>
  );
}
