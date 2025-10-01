import React from "react";
import styles from "./Skills.module.css";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaDatabase } from "react-icons/fa";

function Skills() {
  const skills = [
    { name: "HTML", level: 90, icon: <FaHtml5 color="#e34c26" /> },
    { name: "CSS", level: 85, icon: <FaCss3Alt color="#2965f1" /> },
    { name: "JavaScript", level: 80, icon: <FaJs color="#f7df1e" /> },
    { name: "React", level: 75, icon: <FaReact color="#61dafb" /> },
    { name: "Python", level: 70, icon: <FaPython color="#3776ab" /> },
    { name: "Database", level: 65, icon: <FaDatabase color="#f75590" /> },
  ];

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <h2>Skills</h2>
        <p className={styles.subtitle}>
          Beberapa kemampuan teknis yang saya kuasai.
        </p>

        <div className={styles.grid}>
          {skills.map((skill, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{skill.icon}</div>
              <h4>{skill.name}</h4>
              <div className={styles.progress}>
                <div
                  className={styles.progressBar}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <span className={styles.level}>{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
