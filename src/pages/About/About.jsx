import { motion } from 'framer-motion';
import PageBanner from '../../components/PageBanner/PageBanner';
import LazyImage from '../../components/LazyImage/LazyImage';
import CTABanner from '../../components/CTABanner/CTABanner';
import { images } from '../../data/images';
import styles from './About.module.scss';

const galleryLabels = [
  'Invisalign Treatment',
  'Dental Consultation',
  'Smile Makeover',
  'Healthy smile',
  'Braces Treatment',
  'Patient Care',
];

const galleryItems = [
  { src: images.gallerySmileDesign, label: 'Smile Design', featured: true },
  ...images.gallery.map((src, index) => ({
    src,
    label: galleryLabels[index],
  })),
];

const clinicGalleryLabels = ['Clinic Entrance', 'Our Clinic Interior'];

const specialInterests = [
  'Invisalign Clear Aligners',
  'Orthodontics & Braces',
  'Smile Design',
  'Pediatric Orthodontic Care',
  'Growth Modification Treatments',
  'Advanced Digital Dental Solutions',
];

const About = () => {
  return (
    <>
      <PageBanner
        title="About Dr. Salimiah MDS"
        subtitle="Orthodontist & Invisalign Provider"
        image={images.bannerAbout}
      />

      <section className={`section ${styles.profile}`}>
        <div className="container">
          <div className={styles.profileGrid}>
            <motion.div
              className={styles.doctorImage}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <LazyImage src={images.doctor} alt="Dr. Salimiah MDS" />
            </motion.div>

            <motion.div
              className={styles.profileContent}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="accent">Meet Your Doctor</span>
              <h2>Dr. Salimiah, MDS</h2>
              <p className={styles.credentials}>Orthodontist & Invisalign Provider</p>
              <p className={styles.welcome}>
                Welcome to Shayans Align Dental Invisalign & Orthodontic Centre, Kurnool.
              </p>
              <p>
                Dr. Salimiah is a dedicated orthodontic specialist committed to creating
                healthy, confident smiles through advanced and personalized dental care.
                With expertise in Invisalign clear aligners, braces treatment, smile
                correction, growth modification, and orthodontic care for children and
                adults, the focus is always on comfortable treatment and long-term results.
              </p>
              <p>
                At our clinic, we combine modern technology with patient-centered care to
                provide precise diagnosis, customized treatment plans, and a smooth
                treatment experience. Every patient receives individual attention with the
                goal of achieving functional, healthy, and aesthetic outcomes.
              </p>
              <div className={styles.specialInterests}>
                <h3>Special Interests</h3>
                <ul>
                  {specialInterests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.education}`}>
        <div className="container">
          <div className={styles.educationGrid}>
            <motion.div
              className={styles.educationContent}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="accent">Understanding Orthodontics</span>
              <h2>What Is Orthodontics?</h2>
              <p>
                Orthodontics is a specialized branch of dentistry that focuses on
                diagnosing, preventing, and correcting improperly positioned teeth
                and jaws.
              </p>
              <p>
                Orthodontic treatment improves oral health, function, appearance,
                and self-confidence. Modern techniques allow for faster, more
                comfortable treatment with outstanding results.
              </p>
            </motion.div>

            <motion.div
              className={styles.educationImage}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <LazyImage src={images.invisalign} alt="Orthodontic treatment" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.gallery}`}>
        <div className="container">
          <div className="section-header">
            <span className="accent">Our Clinic</span>
            <h2>Image Gallery</h2>
            <p>A glimpse into our modern orthodontic practice and patient care.</p>
          </div>

          <div className={styles.masonry}>
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.label}
                className={`${styles.galleryItem} ${
                  item.featured ? styles.galleryItemFeatured : ''
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <LazyImage src={item.src} alt={item.label} />
                {!item.featured && (
                  <div className={styles.galleryOverlay}>
                    <span>{item.label}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className={styles.clinicGallery}>
            {images.clinicGallery.map((img, index) => (
              <motion.div
                key={clinicGalleryLabels[index]}
                className={styles.clinicGalleryItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <LazyImage src={img} alt={clinicGalleryLabels[index]} />
                <div className={styles.galleryOverlay}>
                  <span>{clinicGalleryLabels[index]}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.mission}`}>
        <div className="container">
          <div className={styles.missionGrid}>
            <motion.div
              className={styles.missionCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3>Our Mission</h3>
              <p>
                Deliver exceptional orthodontic care with precision, compassion,
                and innovation.
              </p>
            </motion.div>

            <motion.div
              className={`${styles.missionCard} ${styles.vision}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <h3>Our Vision</h3>
              <p>
                To create confident smiles and improve quality of life through
                advanced orthodontics.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default About;
