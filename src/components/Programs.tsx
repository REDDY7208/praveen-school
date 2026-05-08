import styles from "./Programs.module.css";

const programs = [
  {
    icon: "🌸", title: "Pre-Primary", grade: "Nursery – KG2",
    desc: "Play-based, activity-driven learning that builds curiosity, language, and social readiness.",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80",
    color: "#FFF4E6",
  },
  {
    icon: "📚", title: "Primary School", grade: "Grade 1 – 5",
    desc: "Strong foundations in English, Maths, Science, EVS and regional languages.",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&q=80",
    color: "#EFF8F3",
  },
  {
    icon: "🔭", title: "Middle School", grade: "Grade 6 – 8",
    desc: "Project-based and inquiry learning with deepening subject expertise.",
    img: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=500&q=80",
    color: "#EEF2FF",
  },
  {
    icon: "📐", title: "Secondary", grade: "Grade 9 – 10",
    desc: "Board-focused preparation, mock exams, career counselling and mentorship.",
    img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500&q=80",
    color: "#FEF2F2",
  },
  {
    icon: "🎓", title: "Senior Secondary", grade: "Grade 11 – 12",
    desc: "Science, Commerce and Arts streams with specialist faculty and JEE/NEET support.",
    img: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=500&q=80",
    color: "#F0FDF4",
  },
  {
    icon: "⚽", title: "Co-Curricular", grade: "All Grades",
    desc: "Sports, robotics, music, drama, debate and 20+ clubs for all-round development.",
    img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&q=80",
    color: "#FFF7ED",
  },
];

export default function Programs() {
  return (
    <section className={styles.section} id="programs">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.tag}>Academic Programmes</p>
            <h2 className={styles.title}>From First Step to Final Milestone</h2>
          </div>
          <p className={styles.sub}>Structured learning pathways from Nursery to Grade 12, designed to challenge and inspire at every stage.</p>
        </div>
        <div className={styles.grid}>
          {programs.map((p) => (
            <div key={p.title} className={styles.card}>
              <div
                className={styles.cardImg}
                style={{ backgroundImage: `url('${p.img}')` }}
              >
                <div className={styles.gradeBadge}>{p.grade}</div>
              </div>
              <div className={styles.cardBody} style={{ borderTop: `3px solid ${p.color === "#FFF4E6" ? "#D4973A" : p.color === "#EFF8F3" ? "#2D6A4F" : "#4F5DE4"}` }}>
                <div className={styles.cardIcon}>{p.icon}</div>
                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.cardDesc}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
