'use client';

import Image from 'next/image';
import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.blob} />

      <div className={styles.plane1}>
        <Image src="/images/plane.png" alt="Plane" width={150} height={150} priority />
      </div>
      <div className={styles.plane2}>
        <Image src="/images/plane.png" alt="Plane" width={150} height={150} priority />
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <p className={styles.label}>Best Destinations Around The World</p>

          <h1 className={styles.heading}>
            Travel, <span className={styles.underline}>enjoy</span>
            <br /> and live a new
            <br /> and full life
          </h1>

          <p className={styles.description}>
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening. Park gate
            sell they west hard for the.
          </p>

          <div className={styles.actions}>
            <button className={styles.btnPrimary}>Find out more</button>
            <button className={styles.btnPlay}>
              <div className={styles.playIconContainer}>
                <div className={styles.playIcon}>
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
                    <path d="M12 7L0 13.9282L0 0.0717968L12 7Z" fill="white"/>
                  </svg>
                </div>
              </div>
              <span>Play Demo</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}