import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ImagePlaceholder from '../../components/ImagePlaceholder/ImagePlaceholder.jsx';
import ProductCard from '../../components/ProductCard/ProductCard.jsx';
import Reveal from '../../components/Reveal.jsx';
import Icon from '../../components/Icons.jsx';
import NotFound from '../NotFound/NotFound.jsx';
import useApiData from '../../hooks/useApiData.js';
import { getProducts } from '../../api.js';
import { PRODUCTS, SITE, whatsappLink } from '../../data/siteData.js';
import { PRODUCT_DETAILS, STORAGE_TIP } from '../../data/productDetails.js';
import './ProductDetail.css';

const MAX_QTY = 999;

export default function ProductDetail() {
  const { slug } = useParams();
  const products = useApiData(getProducts, PRODUCTS);
  const product = products.find((p) => p.slug === slug);

  if (!product) return <NotFound />;

  // key: start with a fresh size and quantity on every product
  return <ProductView key={slug} product={product} products={products} />;
}

function ProductView({ product, products }) {
  const { slug, name, description, image, sizes = [] } = product;
  const details = PRODUCT_DETAILS[slug];
  const [size, setSize] = useState(sizes[0] || '');
  const [qty, setQty] = useState(1);

  const changeQty = (value) => setQty(Math.min(MAX_QTY, Math.max(1, Math.floor(value) || 1)));

  const choice = size ? `${size} x ${qty}` : `quantity ${qty}`;
  const orderMessage = `Hi FragCeylon, I would like to order ${name} (${choice}). Please send me the price and delivery details.`;
  const enquiryUrl = `/contact?${new URLSearchParams({ product: slug, size, qty })}`;

  const facts = [
    ['Origin', 'Sri Lanka'],
    details && ['Form', details.form],
    sizes.length > 0 && ['Pack sizes', sizes.join(', ')],
    ['Storage', STORAGE_TIP],
  ].filter(Boolean);

  // The next four products in the list
  const start = products.findIndex((p) => p.slug === slug);
  const related = [...products.slice(start + 1), ...products.slice(0, start)].slice(0, 4);

  return (
    <div className="pd-page">
      {/* ---------- PHOTO + ORDER ---------- */}
      <section className="pd">
        <div className="container">
          <nav className="pd__crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products">Products</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>

          <div className="pd__grid">
            <div className="pd__media">
              <ImagePlaceholder src={image} alt={name} label={name} />
            </div>

            <div className="pd__info">
              <span className="pd__eyebrow">Pure Ceylon Spice</span>
              <h1>{name}</h1>
              <p className="pd__lead">{description}</p>

              {sizes.length > 0 && (
                <fieldset className="pd__group">
                  <legend>Pack Size</legend>
                  <div className="pd__sizes">
                    {sizes.map((s) => (
                      <label key={s} className="pd__size">
                        <input
                          type="radio"
                          name="size"
                          value={s}
                          checked={size === s}
                          onChange={() => setSize(s)}
                        />
                        <span>{s}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <div className="pd__group">
                <label htmlFor="pd-qty" className="pd__label">
                  Quantity
                </label>
                <div className="pd__qty">
                  <button type="button" onClick={() => changeQty(qty - 1)} aria-label="Decrease quantity">
                    −
                  </button>
                  <input
                    id="pd-qty"
                    type="number"
                    min="1"
                    max={MAX_QTY}
                    value={qty}
                    onChange={(e) => changeQty(Number(e.target.value))}
                  />
                  <button type="button" onClick={() => changeQty(qty + 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
              </div>

              <div className="pd__actions">
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                >
                  <Icon name="whatsapp" size={20} />
                  Order on WhatsApp
                </a>
                <Link to={enquiryUrl} className="btn btn--dark">
                  <Icon name="mail" size={18} />
                  Send an Enquiry
                </Link>
                <a href={`tel:${SITE.phones[0].tel}`} className="btn btn--outline-dark">
                  <Icon name="phone" size={18} />
                  Call Us
                </a>
              </div>

              <p className="pd__note">
                We will confirm the price and delivery details with you. Buying in bulk? Send us an
                enquiry with the quantity you need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- DETAILS ---------- */}
      <section className="section pd-details">
        <div className="container pd-details__grid">
          {details && (
            <Reveal>
              <h2>
                About This <span>Spice</span>
              </h2>
              <p>{details.about}</p>
              <h3>Great For</h3>
              <ul className="pd-details__uses">
                {details.uses.map((use) => (
                  <li key={use}>
                    <Icon name="leaf" size={20} />
                    {use}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal className="pd-facts" delay={120}>
            <h3>Product Information</h3>
            <dl>
              {facts.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ---------- MORE PRODUCTS ---------- */}
      {related.length > 0 && (
        <section className="section pd-more">
          <div className="container">
            <h2>
              More <span>Spices</span>
            </h2>
            <div className="pd-more__grid">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
