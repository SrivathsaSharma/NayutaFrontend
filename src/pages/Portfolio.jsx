
import PortfolioPreview from '../components/PortfolioPreview.jsx';

export default function Portfolio(){
  return (
    <div>
      <section className="section">
        <div className="container" style={{ marginTop: 20, display:"flex", justifyContent:"center" }}>
          <h2 className="section-title">Portfolio</h2>
          <p className="muted">Projects we've delivered for clients.</p>
          <PortfolioPreview />
        </div>
      </section>
    </div>
  );
}
