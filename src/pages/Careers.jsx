
import React from 'react';

export default function Careers(){
  return (
    <div>
      <section className="section">
        <div className="container">
          <h2 className="section-title">Careers</h2>
          <p className="muted">We're hiring engineers, designers and product people. Remote & local roles available.</p>
          <div className="cards" style={{marginTop:18}}>
            <div className="card">
              <h4>Frontend Developer</h4>
              <div className="muted">React, HTML, CSS, Tailwind (optional)</div>
              <div style={{marginTop:10}}><a className="btn btn-primary" href="/contact">Apply</a></div>
            </div>
            <div className="card">
              <h4>Java Backend Developer</h4>
              <div className="muted">Spring Boot, REST APIs, SQL</div>
              <div style={{marginTop:10}}><a className="btn btn-primary" href="/contact">Apply</a></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
