'use client';

import { useState } from 'react';
import Image from 'next/image'; 
import styles from './Navbar.module.scss';

const navLinks = [
  { name: 'Destinations', href: '#' },
  { name: 'Hotels', href: '#' },
  { name: 'Flights', href: '#' },
  { name: 'Bookings', href: '#' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.inner}`}>
        
        <a href="/" className={styles.logo}>
          <Image 
            src="/images/Logo.png" 
            alt="Jadoo Logo" 
            width={115} 
            height={34} 
            priority
          />
        </a>

        <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href}>{link.name}</a>
            </li>
          ))}
          <li><a href="#">Login</a></li>
          <li>
            <a href="#" className={styles.signupBtn}>Sign up</a>
          </li>
          <li className={styles.lang}>
            EN <span className={styles.arrow}>▾</span>
          </li>
        </ul>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}