"use client";
import { useState } from "react";
import styles from "./Enquiry.module.css";

const grades = [
  "Nursery","KG1","KG2",
  "Grade 1","Grade 2","Grade 3","Grade 4","Grade 5",
  "Grade 6","Grade 7","Grade 8","Grade 9","Grade 10",
  "Grade 11 – Science","Grade 11 – Commerce","Grade 11 – Arts",
];

export default function Enquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    parent: "", phone: "", email: "",
    student: "", grade: "", message: ""
  });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!form.parent || !form.email || !form.grade) {
      alert("Please fill in parent name, email and the grade applying for.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section className={styles.section} id="enquiry">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left info panel */}
          <div className={styles.info}>
            <div
              className={styles.infoImg}
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&q=80')` }}
            >
              <div className={styles.infoOverlay} />
              <div className={styles.infoContent}>
                <p className={styles.tag}>Admissions 2025–26</p>
                <h2 className={styles.infoTitle}>Start Your Child's Journey Today</h2>
                <p className={styles.infoSub}>Fill the form and our admissions counsellor will contact you within 24 hours.</p>
                <div className={styles.contacts}>
                  {[
                    { icon: "📍", t: "Address", v: "Plot 42, Jubilee Hills, Hyderabad – 500 033" },
                    { icon: "📞", t: "Phone",   v: "+91 40 2356 7890" },
                    { icon: "✉️", t: "Email",   v: "admissions@praveenreddyschool.edu.in" },
                    { icon: "🕐", t: "Office",  v: "Mon – Sat, 8:00 AM – 4:00 PM" },
                  ].map(c => (
                    <div key={c.t} className={styles.contactItem}>
                      <span className={styles.contactIcon}>{c.icon}</span>
                      <div>
                        <strong>{c.t}</strong>
                        <span>{c.v}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className={styles.formBox}>
            <div className={styles.formHeader}>
              <h3 className={styles.formTitle}>Admission Enquiry</h3>
              <p className={styles.formSub}>All fields marked * are required</p>
            </div>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>✅</div>
                <h4>Enquiry Submitted!</h4>
                <p>Thank you, {form.parent}. Our admissions team will call you within 24 hours regarding Grade {form.grade}.</p>
              </div>
            ) : (
              <div className={styles.fields}>
                <div className={styles.row}>
                  <div className={styles.group}>
                    <label>Parent / Guardian Name *</label>
                    <input placeholder="Full name" value={form.parent} onChange={set("parent")} />
                  </div>
                  <div className={styles.group}>
                    <label>Phone Number *</label>
                    <input placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={set("phone")} />
                  </div>
                </div>
                <div className={styles.group}>
                  <label>Email Address *</label>
                  <input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
                </div>
                <div className={styles.row}>
                  <div className={styles.group}>
                    <label>Student Name</label>
                    <input placeholder="Child's name" value={form.student} onChange={set("student")} />
                  </div>
                  <div className={styles.group}>
                    <label>Applying for Grade *</label>
                    <select value={form.grade} onChange={set("grade")}>
                      <option value="">Select grade</option>
                      {grades.map(g => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                </div>
                <div className={styles.group}>
                  <label>Message / Questions</label>
                  <textarea
                    placeholder="Any questions about fees, curriculum, transport, hostel, etc."
                    value={form.message}
                    onChange={set("message")}
                    rows={4}
                  />
                </div>
                <button className={styles.submit} onClick={submit}>
                  Submit Enquiry →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
