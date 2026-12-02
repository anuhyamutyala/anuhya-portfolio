const certifications = [
  {
    title: "Oracle Certified Professional: Java SE 21 Developer",
    issuer: "Oracle",
    date: "November 25, 2026",
    level: "Professional",
  },
  {
    title: "Oracle Certified Associate, Java SE 8 Programmer",
    issuer: "Oracle",
    date: "March 17, 2022",
    level: "Associate",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="certifications">
      <h2>Certifications</h2>

      <div className="certifications-grid">
        {certifications.map((cert) => (
          <div className="certification-card" key={cert.title}>
            <span className="certification-level">
              {cert.level} Certification
            </span>

            <h3>{cert.title}</h3>
            <p>Issued by {cert.issuer}</p>
            <p>{cert.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}