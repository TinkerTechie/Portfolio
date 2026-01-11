import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';

const certificates = [
    {
        title: "Hacktoberfest 2025 Super Contributor",
        issuer: "DigitalOcean",
        date: "October 2025",
        description: [
            "Earned Hacktoberfest 2025 Super Contributor recognition for completing a high volume of accepted, high-quality pull requests.",
            "Demonstrated consistent open-source contributions using Git and GitHub while following community contribution standards.",
            "Recognized with an official Holopin digital badge for impactful participation in a global open-source initiative."
        ],
        link: "https://www.holopin.io/hacktoberfest2025/userbadge/cmhk19jfx0001l504z89r9qxx",
        color: "var(--primary-orange)", // We might need to define this or use an existing one
        icon: <Award size={24} />
    },
    {
        title: "Young Turks 2025 – Round 1 Achievement",
        issuer: "Naukri.com",
        date: "2025",
        description: [
            "Selected in Young Turks 2025 Round 1, one of approximately 30,000 candidates who qualified for this stage.",
            "Demonstrated aptitude, problem-solving skills, and competitive performance as per program evaluation criteria."
        ],
        link: "https://www.naukri.com/campus/certificates/young_turks25_round_1_achievement/v0/68d9bd72fac35327673e0c8e?utm_source=certificate&utm_medium=copy&utm_campaign=68d9bd72fac35327673e0c8e",
        color: "var(--primary-blue)",
        icon: <Award size={24} />
    }
];

export default function Certificates() {
    return (
        <section id="certificates" className="certificates-section" style={{ padding: '2rem 0' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="section-header"
                style={{ marginBottom: '3rem' }}
            >
                <h2 className="section-title">Certifications & Achievements <span style={{ fontSize: '1.2em' }}>🏆</span></h2>
                <p className="section-subtitle">
                    Recognition for my contributions to open source and competitive performance.
                </p>
            </motion.div>

            <div className="certificates-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', // Web-friendly grid
                gap: '2rem'
            }}>
                {certificates.map((cert, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="glass-panel"
                        style={{
                            padding: '2rem',
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            height: '100%',
                            border: '1px solid var(--border-light)'
                        }}
                        whileHover={{ y: -5, borderColor: 'var(--primary-blue)' }}
                    >
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1.5rem'
                        }}>
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                padding: '12px',
                                borderRadius: '12px',
                                color: 'var(--primary-blue)'
                            }}>
                                {cert.icon}
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontSize: '0.85rem',
                                color: 'var(--text-secondary)',
                                background: 'rgba(255, 255, 255, 0.03)',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '20px'
                            }}>
                                <Calendar size={14} />
                                {cert.date}
                            </div>
                        </div>

                        <h3 style={{
                            fontSize: '1.25rem',
                            fontWeight: 700,
                            marginBottom: '0.5rem',
                            fontFamily: 'var(--font-heading)',
                            color: 'var(--text-main)'
                        }}>
                            {cert.title}
                        </h3>

                        <p style={{
                            fontSize: '0.9rem',
                            color: 'var(--primary-blue)',
                            fontWeight: 600,
                            marginBottom: '1.5rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                        }}>
                            {cert.issuer}
                        </p>

                        <div style={{
                            flex: 1,
                            marginBottom: '2rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem'
                        }}>
                            {cert.description.map((point, i) => (
                                <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                                    <CheckCircle2 size={16} style={{ color: 'var(--text-muted)', marginTop: '4px', flexShrink: 0 }} />
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                        {point}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                            style={{
                                width: '100%',
                                marginTop: 'auto',
                                justifyContent: 'center'
                            }}
                        >
                            View Certificate <ExternalLink size={16} />
                        </a>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
