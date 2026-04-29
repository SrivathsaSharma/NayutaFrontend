import "./PortfoliloPreview.css";

const projects = [
  { title: "E-Commerce Demo", tag: "Web" },
  { title: "Admin Dashboard", tag: "Full-Stack" },
  { title: "Portfolio Site", tag: "Web" },
  { title: "Chatbot MVP", tag: "AI" },
  { title: "Inventory App", tag: "Web App" },
  { title: "Task Manager", tag: "Full-Stack" }
];

export default function PortfolioPreview() {
  return (
    <div className="portfolio-wrapper">
      <div className="portfolio-cards">

        {projects.map((p, i) => (
          <div className="card" key={i}>

            <div className="project-image">
              Project screenshot
            </div>

            <h4 className="project-title">{p.title}</h4>

            <p className="muted project-tag">
              {p.tag} • Web Application
            </p>

            <div className="project-btn-wrap ali
            gn-items-center">
              <a className="btn btn-primary" href="/contact">
                View Project
              </a>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
