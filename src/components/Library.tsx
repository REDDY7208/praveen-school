import styles from "./Library.module.css";

const categories = [
  { name: "Fiction & Literature",     count: "6,200", pct: 85 },
  { name: "Science & Technology",     count: "5,800", pct: 75 },
  { name: "History & Social Studies", count: "4,500", pct: 60 },
  { name: "Reference & Encyclopedias",count: "3,200", pct: 42 },
  { name: "Arts, Music & Culture",    count: "2,100", pct: 28 },
];

export default function Library() {
  return (
    <section className={styles.section} id="library">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left image */}
          <div className={styles.imgCol}>
            <div
              className={styles.imgMain}
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80')` }}
            />
            <div
              className={styles.imgSub}
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80')` }}
            />
          </div>

          {/* Right content */}
          <div className={styles.content}>
            <p className={styles.tag}>School Library</p>
            <h2 className={styles.title}>A World of Knowledge Awaits</h2>
            <p className={styles.desc}>
              Our library is the intellectual heartbeat of Praveen Reddy School — housing over 25,000 volumes of books, journals, digital resources, and multimedia. Designed for curious minds from Grade 1 to 12.
            </p>

            <div className={styles.statsRow}>
              {[
                { num: "25,000+", lbl: "Books" },
                { num: "500+",    lbl: "Digital Resources" },
                { num: "120",     lbl: "Reading Seats" },
                { num: "8–6 PM",  lbl: "Open Daily" },
              ].map((s) => (
                <div key={s.lbl} className={styles.stat}>
                  <span className={styles.statNum}>{s.num}</span>
                  <span className={styles.statLbl}>{s.lbl}</span>
                </div>
              ))}
            </div>

            <p className={styles.catLabel}>Collection Breakdown</p>
            {categories.map((c) => (
              <div key={c.name} className={styles.catRow}>
                <div className={styles.catMeta}>
                  <span className={styles.catName}>{c.name}</span>
                  <span className={styles.catCount}>{c.count} books</span>
                </div>
                <div className={styles.bar}>
                  <div className={styles.barFill} style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
