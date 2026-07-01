import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaUserMd,
  FaHospital,
} from 'react-icons/fa';
import PageBanner from '../../components/PageBanner/PageBanner';
import ContactForm from '../../components/ContactForm/ContactForm';
import { contactInfo } from '../../data/contact';
import { images, googleMapsEmbedUrl } from '../../data/images';
import styles from './Contact.module.scss';

const Contact = () => {
  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Schedule your consultation today"
        image={images.bannerContact}
      />

      <section className={`section ${styles.contact}`}>
        <div className="container">
          <div className={styles.grid}>
            <motion.div
              className={styles.info}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>Get In Touch</h2>
              <p>
                We&apos;d love to hear from you. Reach out to schedule a consultation
                or ask any questions about our orthodontic services.
              </p>

              <div className={styles.infoCards}>
                <div className={styles.infoCard}>
                  <FaHospital className={styles.icon} />
                  <div>
                    <h4>Clinic Name</h4>
                    <p>
                      {contactInfo.clinicName}
                      <br />
                      {contactInfo.clinicSubtitle}
                    </p>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <FaUserMd className={styles.icon} />
                  <div>
                    <h4>Doctor</h4>
                    <p>{contactInfo.doctor}</p>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <FaMapMarkerAlt className={styles.icon} />
                  <div>
                    <h4>Address</h4>
                    <p>
                      {contactInfo.addressLines.map((line) => (
                        <span key={line}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </p>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <FaPhone className={styles.icon} />
                  <div>
                    <h4>Phone</h4>
                    {contactInfo.phones.map((phone) => (
                      <p key={phone.tel}>
                        <a href={`tel:${phone.tel}`}>{phone.display}</a>
                      </p>
                    ))}
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <FaEnvelope className={styles.icon} />
                  <div>
                    <h4>Email</h4>
                    <p>
                      <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                    </p>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <FaClock className={styles.icon} />
                  <div>
                    <h4>Working Hours</h4>
                    <p>{contactInfo.workingHours}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className={styles.formTitle}>Send Us a Message</h2>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className="container">
          <div className="section-header">
            <span className="accent">Find Us</span>
            <h2>Visit Our Clinic</h2>
          </div>

          <div className={styles.mapWrapper}>
            <iframe
              src={googleMapsEmbedUrl}
              title={`${contactInfo.clinicFullName} Location`}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
