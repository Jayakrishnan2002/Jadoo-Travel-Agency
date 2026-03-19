'use client';

import Image from 'next/image';
import styles from './Destinations.module.scss';

const destinations = [
  {
    name: 'Rome, Italty',
    price: '$5,42k',
    duration: '10 Days Trip',
    img: '/images/rome.webp',
  },
  {
    name: 'London, UK',
    price: '$4.2k',
    duration: '12 Days Trip',
    img: '/images/uk.jpg',
  },
  {
    name: 'Full Europe',
    price: '$15k',
    duration: '28 Days Trip',
    img: '/images/europe.jpg',
  },
];

export default function Destinations() {
  return (
    <section className={styles.destinations}>
      <div className="container">
        <p className={styles.label}>Top Selling</p>
        <h2 className={styles.heading}>Top Destinations</h2>

        <div className={styles.wrapper}>
          <div className={styles.grid}>
            {destinations.map((d, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.imgWrapper}>
                  <Image
                    src={d.img}
                    alt={d.name}
                    width={315}
                    height={320}
                    className={styles.img}
                  />
                </div>
                <div className={styles.info}>
                  <div className={styles.namePrice}>
                    <span className={styles.name}>{d.name}</span>
                    <span className={styles.price}>{d.price}</span>
                  </div>
                  <div className={styles.duration}>
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.11 0.441113C18.735 0.065287 18.212 -0.0934992 17.696 0.0124231L1.139 3.42417C0.589 3.53752 0.147 3.93921 0.024 4.48596C-0.098 5.03272 0.125 5.6025 0.588 5.92215L7.766 10.8752C8.167 11.1523 8.709 11.109 9.061 10.7689L14.731 5.27643L9.58 11.154C9.277 11.4998 9.259 12.0163 9.535 12.3813L14.188 18.5293C14.487 18.9255 14.956 19.1555 15.454 19.1555C15.513 19.1555 15.571 19.1522 15.63 19.1455C16.185 19.0822 16.649 18.7022 16.812 18.1691L19.932 2.22744C20.067 1.53765 19.752 0.831828 19.11 0.441113Z" fill="black"/>
                    </svg>
                    <span>{d.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.decoration}>
             <Image src="/images/Decore.png" alt="decoration" width={100} height={250} />
          </div>
        </div>
      </div>
    </section>
  );
}