import { motion } from 'framer-motion';
import labHero from '../assets/home-lab-hero.png';
import dashboardMockup from '../assets/home-dashboard-mockup.png';
import patientResearch from '../assets/home-patient-research.png';
import medicalLab from '../assets/medical-lab.svg';


const clinicalSites = [
  'Royapettah Government Hospital, Chennai',
  'Tirunelveli Govt Medical College and Hospital, Tirunelveli',
  'Govt Rajaji Hospital, Madurai',
  'Arignar Anna Cancer Memorial Hospital, Kanchipuram',
  'Chengalpattu Govt Medical College and Hospital, Chennai',
  'MNJ Regional Cancer Centre, Hyderabad',
  'Malla Reddy Multi Speciality Hospital, Chennai',
  'Guru Hospital, Madurai'
];
const visualCards = [
  {
    image: dashboardMockup,
    title: 'Clinical data intelligence',
    text: 'Clean trial dashboards, enrollment insights, and operational views for smarter decisions.'
  },
  {
    image: patientResearch,
    title: 'Patient-centered research',
    text: 'Warm, trustworthy clinical experiences that keep participants informed and supported.'
  },
  {
    image: medicalLab,
    title: 'Integrated lab workflows',
    text: 'Mock scientific visuals for discovery, diagnostics, and bioresearch service storytelling.'
  }
];

function Home() {
  return (
    <section className="page home">
      <motion.div className="hero" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <div>
          <p className="eyebrow">Clinical solutions • Bioresearch • Innovation</p>
          <h1>Flexible, scalable research support aligned to your needs.</h1>
          <p>We partner with biotech, pharma, and healthcare innovators to design smarter development pathways, strengthen clinical strategy, and move programs forward with confidence.</p>
          <div className="actions">
            <a className="btn btn-primary" href="/services">Explore Services</a>
            <a className="btn btn-secondary" href="/contact">Contact Us</a>
          </div>
        </div>
        <div className="hero-card hero-card-featured">
          <div className="hero-image-wrap">
            <img src={labHero} alt="Clinical research laboratory team" className="hero-image" />
          </div>
          <div className="hero-card-content">
            <span className="hero-kicker">Research delivery</span>
            <h3>Trusted by innovation-driven teams</h3>
            <ul>
              <li>Clinical development support</li>
              <li>Regulatory and quality strategy</li>
              <li>Data-driven program management</li>
            </ul>
          </div>
        </div>
      </motion.div>

      <div className="stats-grid">
        <div className="stat-card"><strong>20+</strong><span>Specialists</span></div>
        <div className="stat-card"><strong>50+</strong><span>Projects Delivered</span></div>
        <div className="stat-card"><strong>100%</strong><span>Client Focus</span></div>
      </div>


      <section className="clinical-sites" aria-labelledby="clinical-sites-title">
        <div className="clinical-sites-heading">
          <p className="eyebrow">Clinical network</p>
          <h2 id="clinical-sites-title">Clinical Sites</h2>
          <p>Our clinical research reach includes trusted government hospitals, cancer centres, and multi-speciality hospitals across key regions.</p>
        </div>
        <div className="clinical-sites-panel">
          {clinicalSites.map((site) => (
            <div className="clinical-site-item" key={site}>
              <span className="site-marker" aria-hidden="true" />
              <span>{site}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="home-visuals" aria-labelledby="home-visuals-title">
        <div className="section-heading">
          <p className="eyebrow">Research visuals</p>
          <h2 id="home-visuals-title">Images that support your bioresearch story.</h2>
          <p>Locally stored AI, mock, and project-ready scientific visuals for a richer homepage experience.</p>
        </div>
        <div className="visual-grid">
          {visualCards.map((card) => (
            <article className="visual-card" key={card.title}>
              <img src={card.image} alt={card.title} />
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}

export default Home;

