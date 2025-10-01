import React from "react";
import styles from "./About.module.css";
import profile from "../assets/profile.jpg"; // ganti dengan foto kamu

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        {/* Foto */}
        <div className={styles.imageWrapper}>
          <img src={profile} alt="About Me" className={styles.image} />
        </div>

        {/* Teks */}
        <div className={styles.text}>
          <h2>Tentang Saya</h2>
          <p>
            Saya <span className={styles.highlight}>Sindi Sukma Wati</span>, 
            lahir di Banyuwangi 10 Juli 2003.  
            Saat ini saya adalah mahasiswa program alih jenjang 
            <b> D4 Teknik Informatika di Politeknik Negeri Jember</b> dan 
            sebelumnya lulusan <b>D3 Manajemen Informatika</b> di kampus yang sama.
          </p>
          <p>
            Saya memiliki minat besar pada bidang <b>Web Development</b>, 
            <b> UI/UX Design</b>, dan <b>Data Science</b>.  
            Selalu bersemangat untuk mempelajari teknologi baru dan berkolaborasi 
            dalam proyek kreatif.
          </p>

          <div className={styles.infoBox}>
            <div>
              <h4>Pendidikan</h4>
              <p>Politeknik Negeri Jember</p>
            </div>
            <div>
              <h4>Bidang</h4>
              <p>Teknik Informatika</p>
            </div>
            <div>
              <h4>Lokasi</h4>
              <p>Banyuwangi, Indonesia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
