import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote: "The teachers at Praveen Reddy School genuinely care about every child. Our son went from struggling in maths to topping his class in just one year. The personal attention is extraordinary.",
    name: "Rajeshwari Nambiar",
    role: "Parent · Grade 7",
    initials: "RN",
    bg: "#0A1628",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
  },
  {
    quote: "I cleared JEE Advanced and I credit every bit of it to the science faculty here. The labs, the mock tests, the mentorship — it was all exceptional. PRS shaped my future.",
    name: "Karthik Reddy",
    role: "Alumni · JEE Advanced 2023",
    initials: "KR",
    bg: "#2D6A4F",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
  },
  {
    quote: "From the library to the sports ground, every facility is top-notch. Our daughters have blossomed here — academically and as confident young women.",
    name: "Sunitha & Ravi Prasad",
    role: "Parents · Grade 5 & 9",
    initials: "SP",
    bg: "#5C3317",
    img: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=120&q=80",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      {/* Background image strip */}
      <div
        className={styles.strip}
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1400&q=80')` }}
      />
      <div className={styles.stripOverlay} />

      <div className={styles.container}>
        <p className={styles.tag}>Testimonials</p>
        <h2 className={styles.title}>Voices from Our Community</h2>
        <p className={styles.sub}>Parents, students, and alumni share their Praveen Reddy School experience.</p>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <img
                  src={t.img}
                  alt={t.name}
                  className={styles.avatar}
                />
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
