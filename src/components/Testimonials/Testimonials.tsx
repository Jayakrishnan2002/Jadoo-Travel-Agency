'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './Testimonials.module.scss';

const testimonials = [
  {
    quote: 'On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.',
    name: 'Mike taylor',
    role: 'Lahore, Pakistan',
    avatar: '/images/icon.webp' 
  },
  {
    quote: 'Travelling has never been easier with Jadoo. They handled everything perfectly, from flights to hotels.',
    name: 'Chris Thomas',
    role: 'CEO of Red Button',
    avatar: '/images/icon.webp'
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const nextTestimonial = () => {
    setActive((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className={styles.testimonials}>
      <div className={`container ${styles.inner}`}>
        
        <div className={styles.left}>
          <p className={styles.label}>TESTIMONIALS</p>
          <h2 className={styles.heading}>
            What People Say<br />About Us.
          </h2>

          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === active ? styles.activeDot : ''}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>

        <div className={styles.rightContainer}>
          <div className={styles.cardsStack}>
            {testimonials.map((t, i) => {
              let cardClass = styles.card;
              if (i === active) cardClass += ` ${styles.activeCard}`;
              if (i === (active + 1) % testimonials.length) cardClass += ` ${styles.nextCard}`;

              return (
                <div key={i} className={cardClass}>
                  <div className={styles.avatarWrapper}>
                    <Image src={t.avatar} alt={t.name} width={68} height={68} className={styles.avatar} />
                  </div>
                  <p className={styles.quote}>“{t.quote}”</p>
                  <div className={styles.authorInfo}>
                    <p className={styles.name}>{t.name}</p>
                    <p className={styles.role}>{t.role}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.navigation}>
            <button className={styles.navBtn} onClick={prevTestimonial}>
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 8.5L8 1.5L15 8.5" stroke="#BCB7C0" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button className={styles.navBtn} onClick={nextTestimonial}>
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1.5L8 8.5L15 1.5" stroke="#666666" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}