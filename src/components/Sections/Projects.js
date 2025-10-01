import React from "react";
import styles from "./Projects.module.css";

export default function Projects() {
  const projects = [
    {
      title: "Sistem Generate Nomor Surat",
      desc: "Aplikasi internal untuk otomatisasi pembuatan nomor surat di Bank Jatim.",
      tech: ["React", "Node.js", "MySQL"],
      link: "#",
    },
    {
      title: "Website Portfolio",
      desc: "Portfolio pribadi untuk menampilkan profil, skills, experience, dan project.",
      tech: ["React", "CSS Modules"],
      link: "#",
    },
    {
      title: "Aplikasi Kasir Mini",
      desc: "Aplikasi point of sale sederhana dengan fitur manajemen barang & laporan.",
      tech: ["Java", "SQLite"],
      link: "#",
    },
  ];

  return (
    <section id="projects" className={styles.projects}>
      <h2 className={styles.title}>Projects</h2>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <div key={index} className={styles.card}>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className={styles.tech}>
              {project.tech.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
            <a href={project.link} className={styles.btn}>
              Lihat Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
