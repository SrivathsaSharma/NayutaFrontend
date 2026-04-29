const services = [
  {title:'Website Development', desc:'Responsive websites, landing pages and marketing sites.'},
  {title:'Java Full-Stack', desc:'Spring Boot + React/Next.js enterprise applications.'},
  {title:'Web Applications', desc:'Dashboards, admin panels, SAAS apps.'},
  {title:'API Development', desc:'REST & GraphQL APIs and integrations.'},
  {title:'UI / UX Design', desc:'User-centric interfaces and prototypes.'},
  {title:'AI & Automation', desc:'Chatbots, RAG, automation and ML integrations.'},
];

export default function ServicesPreview(){
  return (
    <div className="services-grid">
      {services.map((s,i)=>(
        <div className="service-card" key={i}>
          <h4>{s.title}</h4>
          <p>{s.desc}</p>
          <a className="btn btn-primary" href="/contact">Start Project</a>
        </div>
      ))}
    </div>
  );
}
