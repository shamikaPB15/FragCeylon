import Icon from '../Icons.jsx';
import { SITE } from '../../data/siteData.js';
import './ContactInfoCard.css';

const HELP_WITH = [
  { icon: 'leaf', title: 'Product Enquiries', text: 'Questions about any of our spices.' },
  { icon: 'box', title: 'Bulk Orders', text: 'Supply for restaurants, retailers and wholesale.' },
  { icon: 'tag', title: 'Custom Packaging', text: 'Packs made to suit your needs.' },
];

// Dark side panel next to the contact form: what we help with + opening hours
export default function ContactInfoCard() {
  return (
    <div className="info-card">
      <h3>How Can We Help?</h3>

      <ul className="info-card__list">
        {HELP_WITH.map((item) => (
          <li key={item.title}>
            <span className="info-card__icon">
              <Icon name={item.icon} size={22} />
            </span>
            <span>
              <strong>{item.title}</strong>
              <small>{item.text}</small>
            </span>
          </li>
        ))}
      </ul>

      {/* PLACEHOLDER opening hours – edit SITE.hours in src/data/siteData.js */}
      <div className="info-card__hours">
        <Icon name="clock" size={26} />
        <span>
          <small>Opening Hours</small>
          <strong>{SITE.hours}</strong>
        </span>
      </div>
    </div>
  );
}
