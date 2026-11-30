import { Link } from 'react-router-dom';
import ImagePlaceholder from '../ImagePlaceholder/ImagePlaceholder.jsx';
import './ProductCard.css';

/**
 * One product card. Clicking anywhere on it opens the
 * product's own page (/products/slug).
 */
export default function ProductCard({ product }) {
  const { slug, name, description, image, sizes = [] } = product;

  return (
    <article className="product-card">
      <div className="product-card__media">
        {/* REPLACE: product photo in /public/images/products (800×800) */}
        <ImagePlaceholder src={image} alt={name} label={name} />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">
          {/* This link is stretched over the whole card (see the CSS) */}
          <Link to={`/products/${slug}`} className="product-card__link">
            {name}
          </Link>
        </h3>
        <p className="product-card__desc">{description}</p>
        {sizes.length > 0 && (
          <div className="product-card__sizes">
            <span className="sr-only">Available in:</span>
            {sizes.map((size) => (
              <span key={size} className="product-card__size">
                {size}
              </span>
            ))}
          </div>
        )}
        <span className="btn btn--dark product-card__btn" aria-hidden="true">
          View Details
        </span>
      </div>
    </article>
  );
}
