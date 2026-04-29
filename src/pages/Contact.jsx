

export default function Contact(){
  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-md-8">
              <h2 className="section-title">Get in touch</h2>
              <p className="muted">Tell us about your project and we'll reply in 1 business day.</p>
              <form className="card p-3" onSubmit={(e)=>{e.preventDefault(); alert('Message sent (demo)')}}>
                <input placeholder="Full name" className="form-control mb-2" />
                <input placeholder="Email" className="form-control mb-2" />
                <input placeholder="Company (optional)" className="form-control mb-2" />
                <textarea placeholder="Project details" className="form-control mb-2" style={{minHeight:120}} />
                <button className="btn btn-primary" type="submit">Send Message</button>
              </form>
            </div>

            <div className="col-12 col-md-4">
              <div className="card p-3">
                <h4>Office</h4>
                <div className="muted">Hyderabad, India</div>
                <div className="muted">nayutatechsolutions@gmail.com</div>
                <div className="muted">+91 7075949545</div>
              </div>
              <div className="card p-3 mt-3">
                <h4>Follow us</h4>
                <div className="muted">LinkedIn • Twitter • Instagram</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
