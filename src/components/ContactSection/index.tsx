import { brokerDetails } from '../../data/propertyLandingData';
import "./styles.scss";

export function ContactSection() {
  return (
    <section className="broker-section" id="contact" aria-label="Listing broker">
      <div className="broker-card">
        <img className="broker-card__photo" src={brokerDetails.photo.src} alt={brokerDetails.photo.alt} />
        <div className="broker-card__body">
          <div className="broker-card__name">
            <p>{brokerDetails.role}</p>
            <h2>{brokerDetails.name}</h2>
          </div>
          <address className="broker-card__contact">
            <span>{brokerDetails.licenseId}</span>
            <a href={brokerDetails.phone.href}>{brokerDetails.phone.label}</a>
            <a href={brokerDetails.email.href}>{brokerDetails.email.label}</a>
          </address>
        </div>
      </div>
    </section>
  );
}
