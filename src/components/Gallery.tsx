import styles from "./Gallery.module.css";

const images = [
  { src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&q=80", label: "Campus", span: "wide" },
  { src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=500&q=80", label: "Classroom", span: "" },
  { src: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&q=80", label: "Library", span: "" },
  { src: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=500&q=80", label: "Science Lab", span: "" },
  { src: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&q=80", label: "Sports", span: "wide" },
  { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80", label: "Pre-Primary", span: "" },
];

export default function Gallery() {
  return (
    <section className={styles.section} id="gallery">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.tag}>School Life</p>
          <h2 className={styles.title}>A Glimpse Inside Our Campus</h2>
          <p className={styles.sub}>Real moments from classrooms, labs, library, and grounds — the everyday magic of Praveen Reddy School.</p>
        </div>
        <div className={styles.grid}>
          {images.map((img, i) => (
            <div
              key={i}
              className={`${styles.item} ${img.span === "wide" ? styles.wide : ""}`}
              style={{ backgroundImage: `url('${img.src}')` }}
            >
              <div className={styles.label}>{img.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
