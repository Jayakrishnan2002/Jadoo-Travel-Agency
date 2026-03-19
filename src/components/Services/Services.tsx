'use client';

import Image from 'next/image';
import styles from './Services.module.scss';

const services = [
  {
    icon: '/images/Group 48.png', 
    title: 'Calculated Weather',
    desc: 'Built Wicket longer admire do barton vanity itself do in it.',
  },
  {
    icon: '/images/Group 51.png',
    title: 'Best Flights',
    desc: 'Engrossed listening. Park gate sell they west hard for the.',
    active: true, 
  },
  {
    icon: '/images/events.png',
    title: 'Local Events',
    desc: 'Barton vanity itself do in it. Preferred to sportsmen it engrossed listening.',
  },
  {
    icon: '/images/Group 49.png',
    title: 'Customization',
    desc: 'We deliver outsourced aviation services for military customers.',
  },
];

export default function Services() {
  return (
    <section className={styles.services}>
      <div className={styles.dotsDecoration}>
        <Image src="/images/Group 4.png" alt="decoration" width={100} height={100} />
      </div>

      <div className="container">
        <p className={styles.label}>Category</p>
        <h2 className={styles.heading}>We Offer Best Services</h2>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <div key={i} className={styles.cardWrapper}>
              {s.active && <div className={styles.activeShape} />}
              
              <div className={`${styles.card} ${s.active ? styles.active : ''}`}>
                <div className={styles.iconWrapper}>
                  <Image src={s.icon} alt={s.title} width={60} height={60} />
                </div>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardDesc}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}