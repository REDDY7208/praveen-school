import styles from "./About.module.css";

const features = [
  { icon: "🏆", title: "Award-Winning Curriculum", desc: "CBSE-affiliated with consistent board toppers and national olympiad medals." },
  { icon: "🔬", title: "Modern Science Labs", desc: "Fully equipped physics, chemistry, biology and robotics labs." },
  { icon: "🎨", title: "Arts & Culture", desc: "Drama, music, fine arts and cultural festivals throughout the year." },
  { icon: "⚽", title: "Sports Excellence", desc: "State-level athletes, Olympic coaching, and dedicated sport fields." },
];

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Images column */}
          <div className={styles.images}>
            <div
              className={styles.imgMain}
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80')` }}
            >
              <div className={styles.imgBadge}>
                <span className={styles.badgeNum}>24+</span>
                <span className={styles.badgeTxt}>Years of Excellence</span>
              </div>
            </div>
            <div className={styles.imgRow}>
              <div
                className={styles.imgSmall}
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400&q=80')` }}
              />
              <div
                className={styles.imgSmall}
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1588072432836-e10032774350?w=400&q=80')` }}
              />
            </div>
          </div>

          {/* Text column */}
          <div className={styles.content}>
            <p className={styles.tag}>About Praveen Reddy School</p>
            <h2 className={styles.title}>Rooted in Values,<br />Rising with Excellence</h2>
            <p className={styles.body}>
              Founded in 2001, Praveen Reddy School stands as one of Hyderabad's most trusted educational institutions. We combine rigorous CBSE academics with a nurturing environment that develops the whole child — intellectually, socially, and morally.
            </p>
            <p className={styles.body}>
              Our experienced faculty, world-class infrastructure, and commitment to individualised attention ensure every student reaches their full potential — from the classroom to the stage to the sports field.
            </p>
            <div className={styles.featureGrid}>
              {features.map((f) => (
                <div key={f.title} className={styles.feat}>
                  <div className={styles.featIcon}>{f.icon}</div>
                  <div>
                    <h4 className={styles.featTitle}>{f.title}</h4>
                    <p className={styles.featDesc}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
