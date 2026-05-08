import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logoMark}><span>PRS</span></div>
            <div>
              <div className={styles.schoolName}>Praveen Reddy School</div>
              <div className={styles.tagline}>Est. 2001 · Hyderabad · CBSE Affiliated</div>
            </div>
          </div>
          <p className={styles.brandDesc}>
            Nurturing bright minds and building tomorrow's leaders for over two decades. 
            A school where every child is seen, valued, and inspired to reach their potential.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.col}>
            <h4>Quick Links</h4>
            {["Home","About Us","Programs","Gallery","Library","Testimonials","Enquiry"].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g,"")}`}>{l}</a>
            ))}
          </div>
          <div className={styles.col}>
            <h4>Programs</h4>
            {["Pre-Primary (Nursery–KG2)","Primary School (1–5)","Middle School (6–8)","Secondary (9–10)","Senior Secondary (11–12)","Co-Curricular Activities"].map(p => (
              <a key={p} href="#programs">{p}</a>
            ))}
          </div>
          <div className={styles.col}>
            <h4>Contact Us</h4>
            <div className={styles.contactItem}>
              <span>📍</span>
              <span>Plot 42, Jubilee Hills,<br />Hyderabad – 500 033</span>
            </div>
            <div className={styles.contactItem}>
              <span>📞</span>
              <a href="tel:+914023567890">+91 40 2356 7890</a>
            </div>
            <div className={styles.contactItem}>
              <span>✉️</span>
              <a href="mailto:admissions@praveenreddyschool.edu.in">admissions@praveenreddyschool.edu.in</a>
            </div>
            <div className={styles.contactItem}>
              <span>🕐</span>
              <span>Mon – Sat, 8:00 AM – 4:00 PM</span>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2025 Praveen Reddy School, Hyderabad. All rights reserved.</span>
          <span>Designed with ❤️ for every student</span>
        </div>
      </div>
    </footer>
  );
}
