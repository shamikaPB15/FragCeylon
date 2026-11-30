import Hero from '../../components/Hero/Hero.jsx';
import ProductCard from '../../components/ProductCard/ProductCard.jsx';
import ContactCTA from '../../components/ContactCTA/ContactCTA.jsx';
import OfferCard from '../../components/OfferCard/OfferCard.jsx';
import Reveal from '../../components/Reveal.jsx';
import Icon from '../../components/Icons.jsx';
import useApiData from '../../hooks/useApiData.js';
import { getProducts, getOffers } from '../../api.js';
import { PRODUCTS, OFFERS } from '../../data/siteData.js';
import './Products.css';

const POINTS = [
  { icon: 'leaf', title: '100% Natural', text: 'No artificial colours or fillers.' },
  { icon: 'globe', title: 'Authentic Ceylon', text: 'Genuine spices grown in Sri Lanka.' },
  { icon: 'box', title: 'Packed Fresh', text: 'Sealed to lock in aroma and flavour.' },
  { icon: 'handshake', title: 'Retail & Wholesale', text: 'For kitchens, restaurants and bulk buyers.' },
];

export default function Products() {
  const products = useApiData(getProducts, PRODUCTS);
  const offers = useApiData(getOffers, OFFERS).filter((o) => o.active !== false);

  return (
    <div className="products-page">
      {/* ---------- HERO ---------- */}
      <Hero
        image="/images/products-hero-range.jpg"
        imageLabel="Products Hero Image"
        eyebrow="Shop FragCeylon"
        title="Our Spice Collection"
        subtitle="Pure, aromatic and straight from Sri Lanka."
      >
        <a href="#range" className="btn btn--gold">
          Browse the Range
        </a>
      </Hero>

      {/* ---------- KEY POINTS ---------- */}
      <div className="container">
        <ul className="points">
          {POINTS.map((p) => (
            <li key={p.title} className="points__item">
              <span className="points__icon">
                <Icon name={p.icon} size={26} />
              </span>
              <span>
                <strong>{p.title}</strong>
                <small>{p.text}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- INTRO + PRODUCT GRID ---------- */}
      <section className="section range" id="range">
        <div className="container">
          <Reveal className="range__header">
            <span className="range__eyebrow">Our Range</span>
            <h2>
              Premium <span>Ceylon Spices</span>
            </h2>
            <p>
              Explore FragCeylon&apos;s range of premium Ceylon spices, each carefully selected,
              naturally processed and packed fresh. Available for home kitchens, restaurants and
              wholesale buyers.
            </p>
          </Reveal>

          <div className="product-grid">
            {products.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 4) * 90}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CONTACT CALL-TO-ACTION ---------- */}
      <ContactCTA />

      {/* ---------- OFFERS & DISCOUNTS ---------- */}
      {/* Hidden automatically when no offers are active (backend/data/offers.json) */}
      {offers.length > 0 && (
        <section className="section offers">
          <div className="container">
            <Reveal className="range__header">
              <span className="range__eyebrow">Special Deals</span>
              <h2>
                Offers &amp; <span>Discounts</span>
              </h2>
              <p>Save on your favourite Ceylon spices with our latest offers.</p>
            </Reveal>
            <div className="offers__grid">
              {offers.map((offer, i) => (
                <Reveal key={offer.id} delay={i * 120}>
                  <OfferCard offer={offer} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
