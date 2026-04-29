
import React from 'react';

export default function HeroBlock(){
  return (
    <section className="hero-hero" style={{background:'linear-gradient(135deg,#f7fdff, #eef9ff)'}}>
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-12 col-md-8">
            <h1 className="hero-title">Future-forward digital solutions for businesses</h1>
            <p className="hero-sub">We design and build responsive websites, Java full-stack applications, and AI-powered tools that help companies scale with clean UI and robust backends.</p>
            <div className="hero-cta d-flex gap-2">
              <a className="btn btn-primary" href="/contact">Get a Quote</a>
              <a className="btn btn-outline" href="/portfolio">View Portfolio</a>
            </div>

            <div className="cards mt-3">
              <div className="card">
                <h4>50+ Projects</h4>
                <div className="muted">Delivered across industries</div>
              </div>
              <div className="card">
                <h4>10+ Team</h4>
                <div className="muted">Engineers & Developers</div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card p-3 text-center" style={{borderRadius:20, background:'linear-gradient(180deg,#0C3C78,#1BCDD0)', color:'#fff', boxShadow:'0 18px 50px rgba(2,10,30,0.12)'}}>
              <img src="/Nayuta_Logo.png" alt="logo" style={{width:88, height:88, display:'block', margin:'8px auto'}}/>
              <h3 style={{marginTop:6}}>Nayuta Tech Solutions</h3>
              <p style={{opacity:0.95}}>Modern web apps, full-stack Java solutions & smart automation.</p>
              <div className="mt-2"><a className="btn btn-outline" href="/contact">Contact Us</a></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 
