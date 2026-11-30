import TestimonialCard from '../TestimonialCard/TestimonialCard.jsx';
import Reveal from '../Reveal.jsx';
import useApiData from '../../hooks/useApiData.js';
import { getTestimonials } from '../../api.js';
import { TESTIMONIALS } from '../../data/siteData.js';
import './Testimonials.css';

/**
 * Testimonials section – used on Home and About.
 * Loads from GET /api/testimonials (falls back to siteData.js).
 * NOTE: current reviews are PLACEHOLDERS – replace in backend/data/testimonials.json
 */
export default function Testimonials({ title = 'What Our Customers Say', alt = false }) {
  const testimonials = useApiData(getTestimonials, TESTIMONIALS);

  // The last two words of the title are highlighted
  const words = title.split(' ');
  const lead = words.slice(0, -2).join(' ');
  const highlight = words.slice(-2).join(' ');

  return (
    <section className={`section testimonials ${alt ? 'testimonials--alt' : ''}`}>
      <div className="container">
        <Reveal className="testimonials__header">
          <span className="testimonials__eyebrow">Testimonials</span>
          <h2>
            {lead} <span>{highlight}</span>
          </h2>
          <p>Real words from home cooks, chefs and spice lovers who trust FragCeylon.</p>
        </Reveal>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 100}>
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
