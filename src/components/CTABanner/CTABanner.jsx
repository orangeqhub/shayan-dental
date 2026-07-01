import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarCheck } from 'react-icons/fa';
import styles from './CTABanner.module.scss';

const CTABanner = () => {
  return (
    <section className={styles.banner}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Start Your Smile Transformation?</h2>
          <p>
            Take the first step toward your dream smile. Schedule a consultation
            with Dr. Salimiah MDS today.
          </p>
          <Link to="/contact" className={styles.btn}>
            <FaCalendarCheck />
            Book Appointment
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
