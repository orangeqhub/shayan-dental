import { Link } from 'react-router-dom';
import { brandLogos } from '../../data/brand';
import styles from './Logo.module.scss';

const Logo = ({ variant = 'navbar', useHeroLogo = false, logoSrc: logoSrcProp = null }) => {
  const logoSrc = logoSrcProp || (useHeroLogo ? brandLogos.hero : brandLogos.default);

  return (
    <Link
      to="/"
      className={`${styles.logo} ${styles[variant]} ${useHeroLogo ? styles.onHero : styles.onDefault}`}
    >
      <img
        src={logoSrc}
        alt="Shayans Align Dental - Invisalign & Orthodontic Centre"
        className={styles.image}
      />
    </Link>
  );
};

export default Logo;
