import React from "react";
import styles from "./Hero.module.css";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.container}>
        {/* Foto Profil */}
        <div className={styles.imageWrapper}>
          <img
            src={require("../assets/profile1.jpg")}
            alt="profile"
            className={styles.profileImg}
          />
        </div>

        {/* Teks Intro */}
        <div className={styles.textWrapper}>
          <h1>Halo, Saya <span>Sindi Sukma Wati</span></h1>
          <p>Mahasiswa D4 Teknik Informatika di Politeknik Negeri Jember</p>
          <div className={styles.icons}>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
