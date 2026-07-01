import PageBanner from '../../components/PageBanner/PageBanner';
import DetailedServiceCard from '../../components/ServiceCard/DetailedServiceCard';
import CTABanner from '../../components/CTABanner/CTABanner';
import { images } from '../../data/images';
import { allServices } from '../../data/services';
import styles from './Services.module.scss';

const Services = () => {
  return (
    <>
      <PageBanner
        title="Orthodontic Services"
        subtitle="Comprehensive treatments for every smile"
        image={images.bannerServices}
      />

      <section className={`section ${styles.services}`}>
        <div className="container">
          <div className="section-header">
            <span className="accent">What We Offer</span>
            <h2>Our Services</h2>
            <p>
              Comprehensive orthodontic treatments by Dr. Salimiah — from
              Invisalign and advanced braces to smile design, growth modification,
              and long-term follow-up care.
            </p>
          </div>

          <div className={styles.grid}>
            {allServices.map((service, index) => (
              <DetailedServiceCard
                key={service.id}
                service={service}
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

export default Services;
