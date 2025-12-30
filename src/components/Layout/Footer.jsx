import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3 className={styles.title}>E-Shop</h3>
          <p className={styles.description}>
            Your one-stop shop for everything you need. Quality products, great prices.
          </p>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Quick Links</h4>
          <ul className={styles.links}>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#shipping">Shipping Info</a></li>
            <li><a href="#returns">Returns</a></li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Categories</h4>
          <ul className={styles.links}>
            <li><a href="#electronics">Electronics</a></li>
            <li><a href="#clothing">Clothing</a></li>
            <li><a href="#books">Books</a></li>
            <li><a href="#home">Home & Living</a></li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Follow Us</h4>
          <div className={styles.social}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>
          © {currentYear} E-Shop. Made with <FaHeart className={styles.heart} /> for portfolio
        </p>
      </div>
    </footer>
  );
};

export default Footer;
