import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      {/* Real school campus image as background */}
      <div
        className={styles.bg}
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80')`
        }}
      />
      <div className={styles.overlay} />

      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.badge}>
            <span className={styles.dot} />
            Admissions Open 2025–26
          </div>
          <h1 className={styles.heading}>
            Welcome to<br />
            <em>Praveen Reddy</em><br />
            School
          </h1>
          <p className={styles.sub}>
            Shaping confident, compassionate, and capable young minds since 2001.
            A place where every student is seen, supported, and inspired to excel.
          </p>
          <div className={styles.btns}>
            <a href="#enquiry" className={styles.btnPrimary}>Enquire Now →</a>
            <a href="#programs" className={styles.btnOutline}>Our Programs</a>
          </div>
          <div className={styles.stats}>
            {[
              { num: "3,200+", lbl: "Students" },
              { num: "99%", lbl: "Pass Rate" },
              { num: "150+", lbl: "Faculty" },
              { num: "24 yrs", lbl: "Legacy" },
            ].map((s) => (
              <div key={s.lbl} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLbl}>{s.lbl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating info card */}
        <div className={styles.card}>
          <div className={styles.cardImg}
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80')` }}
          />
          <div className={styles.cardBody}>
            <div className={styles.cardTag}>Why Choose Us</div>
            <h3 className={styles.cardTitle}>A Tradition of Excellence</h3>
            <ul className={styles.cardList}>
              <li>✦ CBSE Affiliated — Hyderabad Board</li>
              <li>✦ Smart Classrooms & Digital Labs</li>
              <li>✦ Olympic-size Sports Facilities</li>
              <li>✦ 25,000+ Book Library</li>
            </ul>
            <a href="#about" className={styles.cardCta}>Learn More</a>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className={styles.wave}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#FAFAF7" />
        </svg>
      </div>
    </section>
  );
}
