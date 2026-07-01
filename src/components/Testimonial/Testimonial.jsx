import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import styles from './Testimonial.module.scss';

const Testimonial = ({ testimonial, index = 0 }) => {
  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <FaQuoteLeft className={styles.quoteIcon} />

      <div className={styles.stars}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      <p className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</p>

      <div className={styles.author}>
        <div className={styles.avatar}>
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <span className={styles.name}>{testimonial.author}</span>
          <span className={styles.role}>— {testimonial.role}</span>
        </div>
      </div>
    </motion.article>
  );
};

export default Testimonial;
