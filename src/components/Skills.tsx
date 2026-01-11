import { motion } from 'framer-motion';
import { Layout, Server, Database, Terminal, Globe, Wrench } from 'lucide-react';

const allSkills = [
    { name: 'React', icon: <Globe size={16} />, category: 'Frontend', color: 'var(--primary-blue)' },
    { name: 'Next.js', icon: <Layout size={16} />, category: 'Frontend', color: 'var(--primary-blue)' },
    { name: 'TypeScript', icon: <CodeIcon />, category: 'Frontend', color: 'var(--primary-blue)' },
    { name: 'Tailwind CSS', icon: <Layout size={16} />, category: 'Frontend', color: 'var(--primary-blue)' },
    { name: 'Framer Motion', icon: <Layout size={16} />, category: 'Frontend', color: 'var(--primary-blue)' },
    { name: 'Node.js', icon: <Server size={16} />, category: 'Backend', color: 'var(--primary-purple)' },
    { name: 'Express', icon: <Server size={16} />, category: 'Backend', color: 'var(--primary-purple)' },
    { name: 'Python', icon: <Terminal size={16} />, category: 'Backend', color: 'var(--primary-purple)' },
    { name: 'PostgreSQL', icon: <Database size={16} />, category: 'Backend', color: 'var(--primary-purple)' },
    { name: 'MySQL', icon: <Database size={16} />, category: 'Tools', color: 'var(--primary-cyan)' },
    { name: 'MongoDB', icon: <Database size={16} />, category: 'Tools', color: 'var(--primary-cyan)' },
    { name: 'Git & GitHub', icon: <Wrench size={16} />, category: 'Tools', color: 'var(--primary-cyan)' },
    { name: 'Data Analysis', icon: <Terminal size={16} />, category: 'Tools', color: 'var(--primary-cyan)' }
];

function CodeIcon() {
    return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>;
}

export default function Skills() {
    return (
        <section id="skills" className="skills-section">
            <div className="container" style={{ maxWidth: '100%' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-header text-left mb-8"
                >
                    <h2 className="section-title">My Expertise <span style={{ fontSize: '1.2em' }}>💻</span></h2>
                    <p className="section-subtitle text-left" style={{ marginBottom: '2rem' }}>
                        Technologies I use to build scalable, high-performance applications.
                    </p>
                </motion.div>

                <div className="skills-grid" style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    {allSkills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="skill-badge glass-panel"
                            style={{
                                padding: '0.75rem 1.25rem',
                                borderRadius: '12px',
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid var(--border-light)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                cursor: 'default',
                                transition: 'all 0.3s ease'
                            }}
                            whileHover={{
                                y: -3,
                                backgroundColor: `color-mix(in srgb, ${skill.color} 15%, transparent)`,
                                borderColor: skill.color,
                                boxShadow: `0 5px 15px -5px ${skill.color}`
                            }}
                        >
                            <div style={{ color: skill.color }}>
                                {skill.icon}
                            </div>
                            <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>{skill.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
