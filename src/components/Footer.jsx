import './Footer.css';
export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="brand-col">
          <img src="/Nayuta_Logo.png" alt="logo" className="foot-logo"/>
          <div>
            <div className="brand-name">Nayuta Tech Solutions</div>
            <div className="muted">Future Forward Solutions</div>
          </div>
        </div>
        <div className="links-col">
          <a href="/services">Services</a>
          <a href="/services">Web Development</a>
          <a href="/services">Full-Stack</a>
          <a href="/services">AI & Automation</a>
        </div>
        <div className="contact-col">
          <div>Contact</div>
          <div className="muted"><a>nayutatechsolutions@gmail.com</a></div>
          <div className="muted">+91 7075949545</div>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Nayuta Tech Solutions. All rights reserved.</div>
    </footer>
  );
}
