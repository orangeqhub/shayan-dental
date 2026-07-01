import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import LazyImage from '../LazyImage/LazyImage';
import styles from './ServiceCard.module.scss';

const ServiceCard = ({ service, index = 0, variant = 'default' }) => {
  return (
    <motion.article
      className={`${styles.card} ${styles[variant]}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <div className={styles.imageWrapper}>
        <LazyImage src={service.image} alt={service.title} className={styles.image} />
        <div className={styles.imageOverlay} />
      </div>

      <div className={styles.content}>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <Link to="/services" className={styles.learnMore}>
          Learn More
          <FaArrowRight />
        </Link>
      </div>
    </motion.article>
  );
};

export default ServiceCard;
