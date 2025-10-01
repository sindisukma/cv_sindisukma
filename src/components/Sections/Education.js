import React from "react";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <section id="education" className={styles.education}>
      <h2 className={styles.title}>Pendidikan</h2>
      <div className={styles.timeline}>
        <div className={styles.card}>
          <div className={styles.date}>2025 - Sekarang</div>
          <div className={styles.content}>
            <h3>D4 Alih Jenjang Teknik Informatika</h3>
            <p>Politeknik Negeri Jember</p>
            <p className={styles.desc}>
              Sedang menempuh studi untuk memperdalam keahlian di bidang
              pemrograman, rekayasa perangkat lunak, dan teknologi informasi.
            </p>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.date}>2021 - 2024</div>
          <div className={styles.content}>
            <h3>D3 Manajemen Informatika</h3>
            <p>Politeknik Negeri Jember</p>
            <p className={styles.desc}>
              Lulus dengan pengalaman di bidang sistem informasi, analisis data,
              dan pengelolaan proyek berbasis IT.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
