import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import Hero from '../../components/Hero/Hero';
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import Testimonial from '../../components/Testimonial/Testimonial';
import CTABanner from '../../components/CTABanner/CTABanner';
import LazyImage from '../../components/LazyImage/LazyImage';
import { images } from '../../data/images';
import { homeServices } from '../../data/services';
import { testimonials } from '../../data/testimonials';
import styles from './Home.module.scss';

const Home = () => {
  return (
    <>
      <Hero />

      <WhyChooseUs />

      <section className={`section ${styles.aboutPreview}`}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <motion.div
              className={styles.aboutImage}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <LazyImage src={images.aboutPreview} alt="Orthodontic care" />
            </motion.div>

            <motion.div
              className={styles.aboutContent}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="accent">About Dr. Salimiah</span>
              <h2>Your Trusted Orthodontist</h2>
              <p>
                Dr. Salimiah is a dedicated orthodontic specialist committed to creating
                healthy, confident smiles through advanced and personalized dental care.
                With expertise in Invisalign clear aligners, braces treatment, smile
                correction, and orthodontic care for children and adults, the focus is
                always on comfortable treatment and long-term results.
              </p>
              <p>
                At Shayans Align Dental Invisalign & Orthodontic Centre, Kurnool, we
                combine modern technology with patient-centered care for precise
                diagnosis and customized treatment plans.
              </p>
              <Link to="/about" className="btn-primary">
                Read More
                <FaArrowRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.servicesPreview}`}>
        <div className="container">
          <div className="section-header">
            <span className="accent">Our Services</span>
            <h2>Comprehensive Orthodontic Solutions</h2>
            <p>
              From Invisalign to traditional braces, we offer a full range of
              treatments to meet your smile goals.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {homeServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.testimonials}`}>
        <div className="container">
          <div className="section-header">
            <span className="accent">Testimonials</span>
            <h2>What Our Patients Say</h2>
            <p>
              Real stories from patients who transformed their smiles with us.
            </p>
          </div>

          <div className={styles.testimonialsGrid}>
            {testimonials.map((testimonial, index) => (
              <Testimonial
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Home;
