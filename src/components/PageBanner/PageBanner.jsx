import { motion } from 'framer-motion';
import LazyImage from '../LazyImage/LazyImage';
import styles from './PageBanner.module.scss';

const PageBanner = ({ title, subtitle, image }) => {
  return (
    <section className={styles.banner}>
      <LazyImage src={image} alt={title} className={styles.bgImage} />
      <div className={styles.overlay} />
      <div className={styles.content}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default PageBanner;
