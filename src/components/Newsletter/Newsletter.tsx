'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './Newsletter.module.scss';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  return (
    <section className={styles.newsletterSection}>
      <div className="container">
        <div className={styles.wrapper}>
          
          <div className={styles.sendIcon}>
            <Image 
              src="/images/Group 77.png" 
              alt="Send" 
              width={70} 
              height={70} 
              priority 
            />
          </div>

          <div className={styles.inner}>
            
            <div className={`${styles.circleDecoration} ${styles.circleLeft}`}>
              <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="200" r="198" stroke="#7E54F3" strokeWidth="0.5" opacity="0.03" />
                <circle cx="200" cy="200" r="160" stroke="#7E54F3" strokeWidth="0.5" opacity="0.06" />
                <circle cx="200" cy="200" r="125" stroke="#7E54F3" strokeWidth="0.5" opacity="0.1" />
                <circle cx="200" cy="200" r="95" stroke="#7E54F3" strokeWidth="0.5" opacity="0.14" />
                <circle cx="200" cy="200" r="70" stroke="#7E54F3" strokeWidth="0.5" opacity="0.18" />
                <circle cx="200" cy="200" r="50" stroke="#7E54F3" strokeWidth="0.5" opacity="0.22" />
              </svg>
            </div>
            
            <div className={`${styles.circleDecoration} ${styles.circleRight}`}>
              <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="200" r="198" stroke="#7E54F3" strokeWidth="0.5" opacity="0.03" />
                <circle cx="200" cy="200" r="160" stroke="#7E54F3" strokeWidth="0.5" opacity="0.06" />
                <circle cx="200" cy="200" r="125" stroke="#7E54F3" strokeWidth="0.5" opacity="0.1" />
                <circle cx="200" cy="200" r="95" stroke="#7E54F3" strokeWidth="0.5" opacity="0.14" />
                <circle cx="200" cy="200" r="70" stroke="#7E54F3" strokeWidth="0.5" opacity="0.18" />
                <circle cx="200" cy="200" r="50" stroke="#7E54F3" strokeWidth="0.5" opacity="0.22" />
              </svg>
            </div>

            <h2 className={styles.heading}>
              Subscribe to get information, latest news and other
              <br /> interesting offers about Jadoo
            </h2>

            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <div className={styles.inputWrapper}>
                <div className={styles.mailIcon}>
                  <Image src="/images/Group 46.png" alt="mail" width={20} height={16} />
                </div>
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.input}
                />
              </div>
              <button className={styles.btn}>Subscribe</button>
            </form>
          </div>

          <div className={styles.dotsDecoration}>
            <Image src="/images/Group 5.png" alt="dots" width={150} height={150} />
          </div>
        </div>
      </div>
    </section>
  );
}