import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import Hero from '../../components/Hero/Hero.jsx';
import ContactInfoCard from '../../components/ContactInfoCard/ContactInfoCard.jsx';
import ContactForm from '../../components/ContactForm/ContactForm.jsx';
import MapEmbed from '../../components/MapEmbed/MapEmbed.jsx';
import Reveal from '../../components/Reveal.jsx';
import Icon from '../../components/Icons.jsx';
import { PRODUCTS, SITE, whatsappLink } from '../../data/siteData.js';
import './Contact.css';

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address)}`;

// Cards that overlap the bottom of the hero
const METHODS = [
  {
    icon: 'phone',
    title: 'Call Us',
    text: 'Speak with our team',
    links: SITE.phones.map((p) => ({ label: p.display, href: `tel:${p.tel}` })),
  },
  {
    icon: 'whatsapp',
    title: 'WhatsApp',
    text: 'Chat with us directly',
    links: [
      {
        label: 'Start a Chat',
        href: whatsappLink('Hi FragCeylon, I would like to know more about your spices.'),
        external: true,
      },
    ],
  },
  {
    icon: 'mail',
    title: 'Email Us',
    text: 'Send us the details',
    links: [{ label: SITE.email, href: `mailto:${SITE.email}` }],
  },
  {
    icon: 'pin',
    title: 'Visit Us',
    text: 'Pilessa, Kurunegala',
    links: [{ label: 'Get Directions', href: DIRECTIONS_URL, external: true }],
  },
];

export default function Contact() {
  // Coming from a product page? → /contact?product=<slug>&size=100g&qty=2
  const [params] = useSearchParams();
  const product = PRODUCTS.find((p) => p.slug === params.get('product'));
  const productName = product?.name || '';
  const size = product?.sizes.includes(params.get('size')) ? params.get('size') : '';
  const qty = Number.parseInt(params.get('qty'), 10);
  const choice = [size, qty > 0 && `quantity ${qty}`].filter(Boolean).join(', ');
  const initialMessage = productName
    ? `Hi FragCeylon, I'm interested in ${productName}${choice ? ` (${choice})` : ''}.`
    : '';

  // Product enquiries skip the hero and land on the form
  const enquiryRef = useRef(null);
  useEffect(() => {
    if (!productName) return;
    // Wait a frame so this runs after the scroll-to-top on page change
    const frame = requestAnimationFrame(() => enquiryRef.current?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [productName]);

  return (
    <div className="contact-page">
      {/* ---------- HERO ---------- */}
      <Hero
        image="/images/contact-hero-enquiry.jpg"
        imageLabel="Contact Hero Image"
        eyebrow="Contact FragCeylon"
        title="Let's Connect"
        subtitle="Bring Ceylon's finest to your kitchen."
      >
        <a href="#enquiry" className="btn btn--gold">
          Send an Enquiry
        </a>
        <a
          href={whatsappLink('Hi FragCeylon, I would like to know more about your spices.')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline"
        >
          WhatsApp Us
        </a>
      </Hero>

      {/* ---------- QUICK CONTACT CARDS ---------- */}
      <div className="container">
        <ul className="methods">
          {METHODS.map((m) => (
            <li key={m.title} className="methods__card">
              <span className="methods__icon">
                <Icon name={m.icon} size={28} />
              </span>
              <h2>{m.title}</h2>
              <p>{m.text}</p>
              <div className="methods__links">
                {m.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- ENQUIRY: DETAILS + FORM ---------- */}
      <section className="section enquiry" id="enquiry" ref={enquiryRef}>
        <div className="container">
          <Reveal className="contact-head">
            <span className="contact-head__eyebrow">Get in Touch</span>
            <h2>
              Send Us an <span>Enquiry</span>
            </h2>
            <p>
              Reach out for product enquiries, bulk orders, or custom packaging. Our team is happy to
              help you find the perfect Ceylon spices.
            </p>
          </Reveal>

          <Reveal className="enquiry__panel">
            <ContactInfoCard />
            <ContactForm product={productName} initialMessage={initialMessage} />
          </Reveal>
        </div>
      </section>

      {/* ---------- MAP ---------- */}
      <section className="section locate">
        <div className="container">
          <Reveal className="contact-head">
            <span className="contact-head__eyebrow">Find Us</span>
            <h2>
              Our <span>Location</span>
            </h2>
          </Reveal>

          <Reveal className="locate__frame">
            <MapEmbed />
            <div className="locate__card">
              <span className="locate__icon">
                <Icon name="pin" size={24} />
              </span>
              <h3>{SITE.name}</h3>
              <p>{SITE.address}</p>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--gold"
              >
                Get Directions
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
