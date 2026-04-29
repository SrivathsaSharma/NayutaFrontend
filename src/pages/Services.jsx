import "../components/Services.css"; // <-- Correct path
import ServicesPreview from '../components/ServicesPreview.jsx';

export default function Services(){
  return (
    <section className="services-section">
      <div className="services-container">

        <h2 className="services-title">Services We Offer</h2>

        <p className="services-subtitle">
          Comprehensive services from design to deployment.
        </p>

        <ServicesPreview />

      </div>
    </section>
  );
}
