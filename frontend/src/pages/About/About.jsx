import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero.jsx';
import TeamCard from '../../components/TeamCard/TeamCard.jsx';
import Testimonials from '../../components/Testimonials/Testimonials.jsx';
import ImagePlaceholder from '../../components/ImagePlaceholder/ImagePlaceholder.jsx';
import Reveal from '../../components/Reveal.jsx';
import Icon from '../../components/Icons.jsx';
import { TEAM, WHY_CHOOSE_US } from '../../data/siteData.js';
import './About.css';

// Section heading in the same style as the home page
function Heading({ eyebrow, title, highlight, text }) {
  return (
    <Reveal className="about-head">
      <span className="about-head__eyebrow">{eyebrow}</span>
      <h2>
        {title} <span>{highlight}</span>
      </h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

export default function About() {
  return (
    <div className="about-page">
      {/* ---------- HERO ---------- */}
      <Hero
        image="/images/about-hero.jpg"
        imageLabel="About Hero Image"
        eyebrow="About FragCeylon"
        title="Our Story"
        subtitle="Rooted in Sri Lanka's spice heritage."
      />

      {/* ---------- INTRO – BUSINESS & PEOPLE ---------- */}
      <section className="section about-intro">
        <div className="container about-intro__grid">
          <Heading
            eyebrow="Who We Are"
            title="From Sri Lankan Spice Gardens to"
            highlight="Your Kitchen"
          />
          <Reveal className="about-intro__text" delay={120}>
            <p>
              FragCeylon was started by a small team who grew up surrounded by the sights and scents
              of Sri Lankan spice gardens. We saw how much care local farmers put into their harvest
              and wanted to share that quality with the world. Based in Kurunegala, we partner
              directly with growers and handle every step ourselves, from selection and drying to
              grading and packing, so you get spices that are honest, fresh and truly Ceylon.
            </p>
            <Link to="/products" className="btn btn--dark">
              Explore Our Spices
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- VISION & MISSION ---------- */}
      <section className="section about-dark">
        <div className="container vm">
          <Reveal className="vm__card">
            <span className="vm__icon"><Icon name="eye" size={30} /></span>
            <h3>Our Vision</h3>
            <p>
              To be a trusted name worldwide for authentic Ceylon spices, bringing the true taste of
              Sri Lanka to every kitchen while uplifting the farming communities behind it.
            </p>
          </Reveal>
          <Reveal className="vm__card" delay={120}>
            <span className="vm__icon"><Icon name="target" size={30} /></span>
            <h3>Our Mission</h3>
            <p>
              To source the finest spices directly from Sri Lankan farmers, process them with care and
              strict quality standards, and deliver them fresh, pure and fairly priced, while building
              long-term, fair partnerships with our growers.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- WHY CHOOSE US ---------- */}
      <section className="section about-why">
        <div className="container">
          <Heading
            eyebrow="Our Promise"
            title="Why"
            highlight="Choose Us"
            text="Six reasons home cooks, chefs and businesses choose FragCeylon."
          />
          <div className="why-grid">
            {WHY_CHOOSE_US.map((item, i) => (
              <Reveal key={item.title} delay={i * 80} className="why-card">
                <span className="why-card__icon"><Icon name={item.icon} size={28} /></span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <span className="why-card__number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- THE PEOPLE BEHIND ---------- */}
      <section className="section about-dark about-team">
        <div className="container">
          <Heading
            eyebrow="Our Team"
            title="The People Behind"
            highlight="FragCeylon"
            text="A small, passionate team that cares about every pack that leaves our hands."
          />
          {/* PLACEHOLDER team – edit TEAM in src/data/siteData.js */}
          <div className="team-grid">
            {TEAM.map((member, i) => (
              <Reveal key={member.role} delay={i * 120}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BUSINESS DESCRIPTION ---------- */}
      <section className="section about-craft">
        <div className="container story">
          <Reveal className="story__media">
            <ImagePlaceholder
              src="/images/about-business.jpg"
              alt="Turmeric, ginger and ground spices on a banana leaf"
              label="Business Image – 1000×800"
            />
          </Reveal>
          <Reveal className="story__text" delay={120}>
            <div className="about-head">
              <span className="about-head__eyebrow">Our Craft</span>
              <h2>
                Grown with Care, <span>Packed with Pride</span>
              </h2>
            </div>
            <p>
              Every spice we offer begins its journey in the fertile soils of Sri Lanka. We work hand
              in hand with experienced farmers who use time-honoured methods passed down through
              generations. From hand-peeling cinnamon bark into delicate quills to sun-drying
              peppercorns and cloves, each step is done with patience and respect for the craft.
            </p>
            <p>
              Whether you are a home cook, a restaurant, or a business looking for bulk supply, we are
              here to help. We keep our process transparent, our quality consistent, and our service
              personal. When you choose FragCeylon, you are not only getting pure, flavourful spices.
              You are also supporting the local communities who grow them.
            </p>
            <Link to="/contact" className="btn btn--dark">
              Get in Touch
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <Testimonials />
    </div>
  );
}
