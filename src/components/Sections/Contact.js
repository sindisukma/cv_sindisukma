import React from "react";
import styles from "./Contact.module.css";
import { FaEnvelope, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <h2 className={styles.title}>Contact Me</h2>
      <p className={styles.subtitle}>
        Punya pertanyaan, project, atau ingin berkolaborasi? Silakan hubungi saya melalui form atau sosial media di bawah ini.
      </p>

      <div className={styles.container}>
        {/* Form Contact */}
        <form className={styles.form}>
          <input type="text" placeholder="Nama Anda" required />
          <input type="email" placeholder="Email Anda" required />
          <textarea placeholder="Pesan Anda" rows="5" required></textarea>
          <button type="submit">Kirim Pesan</button>
        </form>

        {/* Info Contact */}
        <div className={styles.info}>
          <h3>Hubungi Saya</h3>
          <p><FaEnvelope className={styles.icon}/> sindisukma29@gmail.com</p>
          <div className={styles.socials}>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
