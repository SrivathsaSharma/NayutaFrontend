import React from 'react';

export default function About(){
  return (
    <section className="section">
      <div className="container">
        <div className="row g-4 align-items-start">

          <div className="col-12 col-md-8">
            <h2 className="section-title">About Nayuta Tech Solutions</h2>

            <p className="muted" style={{maxWidth: '100%'}}>
              Nayuta Tech Solutions builds reliable and scalable digital products 
              for startups and enterprises. Our team focuses on modern UI, 
              robust backend systems, and measurable business outcomes.
            </p>

            <ul style={{marginTop:16, lineHeight:'1.8', color:'#345'}}>
              <li>Quality-first development</li>
              <li>Transparent communication</li>
              <li>On-time delivery</li>
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <div className="card p-3">
              <h4 style={{color:'#0C3C78', marginBottom:10}}>Our Process</h4>
              <ol className="muted" style={{lineHeight:'1.7'}}>
                <li>Discover — Understand requirements</li>
                <li>Design — Wireframes & prototypes</li>
                <li>Build — Implementation & tests</li>
                <li>Launch — Deploy & monitor</li>
              </ol>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
