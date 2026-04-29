
import HeroBlock from '../components/HeroBlock.jsx';
import PortfolioPreview from '../components/PortfolioPreview.jsx';
import Services from './Services.jsx';

export default function Home(){
  return (
    <div>
      <HeroBlock/>
      <section className="section">
        <div className="container">
          
          <Services />
        </div>
      </section>

      <section className="section" style={{paddingTop:8}}>
        <div className="container">
          <h2 className="section-title">Selected Projects</h2>
          <p className="muted">A quick look at our work and case studies.</p>
          <PortfolioPreview />
        </div>
      </section>
    </div>
  );
}
