import { Link } from 'react-router-dom';
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from 'react-icons/fa';
import Logo from '../Logo/Logo';
import { contactInfo } from '../../data/contact';
import { footerServices } from '../../data/services';
import styles from './Footer.module.scss';
import footerLogoImg from '../../assets/images/footer-logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const renderServiceItems = (services) =>
    services.map((service) => (
      <li key={service.id} className={styles.serviceItem}>
        <Link to="/services">{service.title}</Link>
        {service.highlights.length > 0 && (
          <ul className={styles.serviceHighlights}>
            {service.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </li>
    ));

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo variant="footer" logoSrc={footerLogoImg} />
            <p className={styles.brandDesc}>
              Creating beautiful, healthy smiles through advanced orthodontic treatments
              with compassion and precision.
            </p>
            <div className={styles.social}>
              <a
                href="https://www.facebook.com/share/1PGtstaLYj/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.instagram.com/shayansaligndental/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.youtube.com/channel/UCRmiuke1Zf2i659GH1oqWyA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
              <a href="#" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
          </div>

          <div className={styles.column}>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className={`${styles.column} ${styles.servicesColumn}`}>
            <h4>Our Services</h4>
            <ul className={styles.servicesList}>
              {renderServiceItems(footerServices)}
            </ul>
          </div>

          <div className={styles.column}>
            <h4>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <FaMapMarkerAlt />
                <span>
                  <strong>{contactInfo.clinicName}</strong>
                  <br />
                  {contactInfo.clinicSubtitle}
                  <br />
                  {contactInfo.addressLines.join(' ')}
                </span>
              </li>
              {contactInfo.phones.map((phone) => (
                <li key={phone.tel}>
                  <FaPhone />
                  <a href={`tel:${phone.tel}`}>{phone.display}</a>
                </li>
              ))}
              <li>
                <FaEnvelope />
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
              <li>
                <FaClock />
                <span>{contactInfo.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} Dr. Salimiah MDS. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
