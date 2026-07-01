import { motion } from 'framer-motion';
import { whyChooseUsItems } from '../../data/whyChooseUs';
import styles from './WhyChooseUs.module.scss';

const WhyChooseUs = () => {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-header">
          <span className="accent">Why Choose Us</span>
          <h2>Excellence in Orthodontic Care</h2>
          <p>
            Experience world-class orthodontic treatment with a personal touch
            at our modern clinic.
          </p>
        </div>

        <div className={styles.grid}>
          {whyChooseUsItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className={styles.iconWrapper}>
                  <Icon />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
