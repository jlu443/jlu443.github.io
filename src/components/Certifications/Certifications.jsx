import useScrollReveal from '../../hooks/useScrollReveal.js'
import certifications from '../../data/certifications.json'
import styles from './Certifications.module.css'

const statusLabels = {
  completed: 'Certified',
  'in-progress': 'In Progress',
}

export default function Certifications() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="certs" className={styles.section}>
      <div ref={ref} className={`${styles.container} ${isVisible ? 'reveal visible' : 'reveal'}`}>
        <h2 className="section-heading">ls ./certifications</h2>
        <div className={styles.grid}>
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className={`${styles.card} ${cert.status === 'in-progress' ? styles.inProgress : ''}`}
            >
              <span className={`${styles.badge} ${styles[cert.status === 'completed' ? 'completed' : 'pending']}`}>
                {statusLabels[cert.status]}
              </span>
              <h3 className={styles.name}>{cert.name}</h3>
              <p className={styles.issuer}>{cert.issuer}</p>
              {cert.description && <p className={styles.description}>{cert.description}</p>}
              {cert.url && (
                <a
                  href={cert.url}
                  className={styles.credential}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View credential &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
