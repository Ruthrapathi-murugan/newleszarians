import missionGraphic from '../assets/mock-mission.svg';
import visionGraphic from '../assets/mock-vision.svg';
import aboutTeam from '../assets/about-team-operations.png';
import aboutQuality from '../assets/about-quality-process.png';
import anandImage from '../assets/anand.jpg';
import ranjithImage from '../assets/ranjith.jpg';
import yatiImage from '../assets/yati.jpg';

const strengths = [
  'Clinical trial project management and site coordination',
  'Monitoring support with experienced CRAs and quality oversight',
  'Regulatory documentation, feasibility support, and study start-up guidance',
  'Flexible execution using Leszarians SOPs or sponsor procedures'
];

const processSteps = [
  {
    title: 'Feasibility & planning',
    text: 'We support quick feasibility assessments, study planning, site readiness, and practical execution roadmaps.'
  },
  {
    title: 'Clinical operations',
    text: 'Our team coordinates monitoring, documentation, timelines, and communication across stakeholders.'
  },
  {
    title: 'Quality & compliance',
    text: 'Quality-focused workflows help maintain reliable trial conduct, clear records, and sponsor confidence.'
  }
];

function About() {
  return (
    <section className="page about-page">
      <div className="about-top about-hero-panel">
        <div>
          <p className="eyebrow">About Leszarians</p>
          <h1>Built to support reliable clinical research from planning to delivery.</h1>
          <p>Leszarians was started in June 2012 with a team of one medical officer, seven CRAs, and two QA people. Since then, we have expanded with a strong team dedicated to delivering quality service to our clients.</p>
          <p>We provide strategic advice on the clinical trial approval process and support project management, monitoring, regulatory support, statistics, and full study management.</p>
          <div className="about-highlights">
            <span>Since 2012</span>
            <span>Clinical operations</span>
            <span>Quality-focused delivery</span>
          </div>
        </div>
        <img src={aboutTeam} alt="Clinical research operations team collaborating" className="about-graphic about-photo" />
      </div>

      <div className="about-details">
        <div className="info-card">
          <div className="section-icon">
            <img src={missionGraphic} alt="Mission illustration" />
          </div>
          <h3>Mission</h3>
          <p>Our mission is to help our clients bring the miracles of medicine to market sooner. We aim to provide healthcare services in a fiscally responsible manner while contributing to the physical, psychological, social, and spiritual well-being of the patients and communities served.</p>
        </div>
        <div className="info-card">
          <div className="section-icon">
            <img src={visionGraphic} alt="Vision illustration" />
          </div>
          <h3>Vision</h3>
          <p>Our goal is to be one of the best clinical service units in the country. We work together across functions and regions, collaborating actively to solve challenges and advance shared clinical research goals.</p>
        </div>
      </div>

      <section className="about-story-grid">
        <div className="story-card">
          <p className="eyebrow">What we do</p>
          <h2>Practical expertise for sponsors, sites, and research teams.</h2>
          <p>Studies may be conducted using Leszarians SOPs or the sponsor’s procedures. Our experienced staff help clients benefit from responsive feasibility, local site knowledge, disciplined monitoring, and dependable study support.</p>
          <ul className="strength-list">
            {strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <img src={aboutQuality} alt="Clinical research quality process and study documentation" className="about-process-image" />
      </section>

      <section className="process-section">
        <div className="section-heading">
          <p className="eyebrow">Our approach</p>
          <h2>Structured support across the study lifecycle.</h2>
          <p>From early feasibility to operational follow-through, we focus on clarity, quality, and practical execution.</p>
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article className="process-card" key={step.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="team-section">
        <div className="team-heading">
          <span>Our</span>
          <h2>Management Team</h2>
        </div>
        <div className="team-grid">
          <div className="team-card">
            <img src={anandImage} alt="Dr. Anand Kumar Paulraj" className="team-avatar-img" />
            <div>
              <h4>Dr. Anand Kumar Paulraj</h4>
              <p>Managing Director</p>
            </div>
          </div>
          <div className="team-card">
            <img src={ranjithImage} alt="Dr. Ranjith Kumar Karunanidhi" className="team-avatar-img" />
            <div>
              <h4>Dr. Ranjith Kumar Karunanidhi</h4>
              <p>Sr. Project Manager - Clinical Operations & Regulatory Affairs</p>
            </div>
          </div>
          <div className="team-card">
            <img src={yatiImage} alt="Dr. Yati Chugh" className="team-avatar-img" />
            <div>
              <h4>Dr. Yati Chugh</h4>
              <p>Chief Scientific Officer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
