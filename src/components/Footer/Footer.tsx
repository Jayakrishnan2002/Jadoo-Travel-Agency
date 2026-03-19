'use client';

import Image from 'next/image';
import styles from './Footer.module.scss';

const footerLinks = {
  Company: ['About', 'Careers', 'Mobile'],
  Contact: ['Help/FAQ', 'Press', 'Affiliates'],
  More: ['Airlinefees', 'Airline', 'Low fare tips'],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.brand}>
          <div className={styles.logoWrapper}>
            <Image src="/images/Jadoo..png" alt="Jadoo" width={150} height={40} />
          </div>
          <p className={styles.tagline}>
            Book your trip in minutes, get full<br />Control for much longer.
          </p>
        </div>

        {Object.entries(footerLinks).map(([group, links]) => (
          <div key={group} className={styles.col}>
            <h4 className={styles.colTitle}>{group}</h4>
            <ul className={styles.linkList}>
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className={styles.link}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className={styles.lastCol}>
          <div className={styles.social}>
            <a href="#" className={styles.socialIcon}>
              <Image src="/images/Social (1).png" alt="Facebook" width={45} height={45} />
            </a>
            <a href="#" className={styles.socialIcon}>
              <Image src="/images/Social.png" alt="Instagram" width={45} height={45} />
            </a>
            <a href="#" className={styles.socialIcon}>
              <Image src="/images/Social (2).png" alt="Twitter" width={45} height={45} />
            </a>
          </div>
          
          <h4 className={styles.discoverTitle}>Discover our app</h4>
          
          <div className={styles.appBadges}>
            <a href="#" className={styles.badge}>
              <Image src="/images/Google Play.png" alt="Google Play" width={110} height={35} />
            </a>
            <a href="#" className={styles.badge}>
              <Image src="/images/Play Store.png" alt="App Store" width={110} height={35} />
            </a>
          </div>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>All rights reserved@jadoo.co</p>
      </div>
    </footer>
  );
}