import React from "react";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <h2 className={styles.title}>Pengalaman</h2>
      <div className={styles.timeline}>
        <div className={styles.card}>
          <div className={styles.date}>Sep 2023 - Jan 2024</div>
          <div className={styles.content}>
            <h3>Magang Divisi Teknologi Informasi <span>@ Bank Jatim Kantor Pusat</span></h3>
            <p>
              Bertugas untuk melakukan rebuild sistem generate nomor surat agar lebih efisien dan sesuai dengan kebutuhan operasional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
