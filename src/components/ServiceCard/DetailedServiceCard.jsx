import { motion } from 'framer-motion';
import {
  FaTeeth,
  FaTeethOpen,
  FaChild,
  FaUserMd,
  FaSmile,
  FaAlignCenter,
  FaShieldAlt,
} from 'react-icons/fa';
import { MdOutlineMedicalServices } from 'react-icons/md';
import LazyImage from '../LazyImage/LazyImage';
import styles from './DetailedServiceCard.module.scss';

const iconMap = {
  invisalign: FaTeeth,
  braces: FaTeethOpen,
  ceramic: FaAlignCenter,
  retainer: FaShieldAlt,
  bite: MdOutlineMedicalServices,
  smile: FaSmile,
  pediatric: FaChild,
  adult: FaUserMd,
  makeover: FaSmile,
  growth: FaChild,
  consultation: MdOutlineMedicalServices,
  digital: FaAlignCenter,
  space: MdOutlineMedicalServices,
  preventive: FaShieldAlt,
  alignment: FaAlignCenter,
  customized: FaSmile,
};

const DetailedServiceCard = ({ service, index = 0 }) => {
  const Icon = iconMap[service.icon] || FaTeeth;

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
    >
      <div className={styles.imageWrapper}>
        <LazyImage src={service.image} alt={service.title} className={styles.image} />
        <div className={styles.iconBadge}>
          <Icon />
        </div>
      </div>

      <div className={styles.content}>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        {service.highlights?.length > 0 && (
          <ul className={styles.highlights}>
            {service.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <button type="button" className={styles.learnMore}>
          Learn More
        </button>
      </div>
    </motion.article>
  );
};

export default DetailedServiceCard;
