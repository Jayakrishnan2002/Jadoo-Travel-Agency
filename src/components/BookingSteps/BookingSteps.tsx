'use client';

import Image from 'next/image';
import styles from './BookingSteps.module.scss';

const steps = [
  {
    icon: '/images/Group 7.png', 
    title: 'Choose Destination',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
  },
  {
    icon: '/images/Group 12.png',
    title: 'Make Payment',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
  },
  {
    icon: '/images/Group 11.png',
    title: 'Reach Airport on Selected Date',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
  },
];

export default function BookingSteps() {
  return (
    <section className={styles.booking}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.left}>
          <p className={styles.label}>Easy and Fast</p>
          <h2 className={styles.heading}>
            Book Your Next Trip<br />In 3 Easy Steps
          </h2>

          <div className={styles.steps}>
            {steps.map((s, i) => (
              <div key={i} className={styles.step}>
                <div className={styles.iconWrapper}>
                   <Image src={s.icon} alt={s.title} width={48} height={48} />
                </div>
                <div>
                  <h4 className={styles.stepTitle}>{s.title}</h4>
                  <p className={styles.stepDesc}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.tripCard}>
            <div className={styles.cardImage}>
              <Image src="/images/greeceimg.jpg" alt="Greece" width={320} height={160} className={styles.mainImg} />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.tripName}>Trip To Greece</h3>
              <p className={styles.tripMeta}>14-29 June | by Robbin j.</p>
              
              <div className={styles.iconButtons}>
                 <span className={styles.iconCircle}>🍃</span>
                 <span className={styles.iconCircle}>🗺️</span>
                 <span className={styles.iconCircle}>✈️</span>
              </div>

              <div className={styles.cardBottom}>
                <div className={styles.people}>
                   <span className={styles.buildingIcon}>🏢</span>
                   <p>24 people going</p>
                </div>
                <button className={styles.heartBtn}>❤️</button>
              </div>
            </div>

            <div className={styles.floatingCard}>
               <div className={styles.floatContent}>
                  <p className={styles.ongoing}>Ongoing</p>
                  <p className={styles.floatTitle}>Trip to rome</p>
                  <p className={styles.percent}><span>40%</span> completed</p>
                  <div className={styles.floatProgress}>
                     <div className={styles.fill} style={{ width: '40%' }}></div>
                  </div>
               </div>
            </div>
          </div>
          
          <div className={styles.bgGlow}></div>
        </div>

      </div>
    </section>
  );
}