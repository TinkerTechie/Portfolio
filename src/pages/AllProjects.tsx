import { motion } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { projects as allProjects } from '../data/projects';

export default function AllProjects() {
    return (
        <div className="app-container">
            <main className="main-content">
                <section className="projects-page-section" style={{ padding: '4rem 0' }}>
                    <div className="container" style={{ margin: '0 auto' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="section-header text-center mb-12"
                        >
                            <h1 className="section-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                                All Projects <span style={{ fontSize: '1.2em' }}>🚀</span>
                            </h1>
                            <p className="section-subtitle" style={{ maxWidth: '700px', margin: '0 auto' }}>
                                A comprehensive showcase of my full-stack applications, AI tools, and open-source contributions.
                            </p>
                        </motion.div>

                        <div className="projects-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                            gap: '2rem'
                        }}>
                            {allProjects.map((project, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="glass-panel project-card-extended spotlight-card"
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        padding: '2rem',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        height: '100%',
                                        boxShadow: 'var(--card-shadow)',
                                        '--mouse-x': '0px',
                                        '--mouse-y': '0px'
                                    } as any}
                                    onMouseMove={(e) => {
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                                        e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                                    }}
                                >
                                    {project.featured && (
                                        <div style={{
                                            position: 'absolute',
                                            top: '1.5rem',
                                            right: '-2rem',
                                            background: 'var(--primary-purple)',
                                            padding: '0.25rem 3rem',
                                            transform: 'rotate(45deg)',
                                            fontSize: '0.7rem',
                                            fontFamily: 'var(--font-heading)',
                                            fontWeight: 'bold',
                                            color: 'white',
                                            zIndex: 5,
                                            boxShadow: '0 2px 10px rgba(139, 92, 246, 0.3)'
                                        }}>
                                            FEATURED
                                        </div>
                                    )}

                                    <div className="project-visual">
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            transition={{ duration: 0.3 }}
                                            style={{
                                                borderRadius: '1.25rem',
                                                overflow: 'hidden',
                                                boxShadow: '0 10px 30px -10px rgba(0, 102, 255, 0.15)',
                                                border: '1px solid var(--border-light)'
                                            }}
                                        >
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                style={{ width: '100%', height: 'auto', display: 'block' }}
                                            />
                                        </motion.div>
                                    </div>

                                    <div className="project-info-extended">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', marginTop: '1.5rem' }}>
                                            <div style={{ color: project.accentColor }}>{project.icon}</div>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.15em',
                                                color: project.accentColor,
                                                fontWeight: 800,
                                                fontFamily: 'var(--font-heading)'
                                            }}>
                                                {project.type}
                                            </span>
                                        </div>
                                        <h3 className="project-title" style={{ fontSize: '1.75rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>{project.title}</h3>
                                        <p className="project-description" style={{ fontSize: '1rem', marginBottom: '1.5rem', opacity: 0.9, lineHeight: 1.6 }}>{project.description}</p>

                                        {project.problem && (
                                            <div style={{ marginBottom: '1.75rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic', borderLeft: `3px solid ${project.accentColor}`, paddingLeft: '1.25rem' }}>
                                                "{project.problem}"
                                            </div>
                                        )}

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
                                            {project.features.map((feature) => (
                                                <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem' }}>
                                                    <CheckCircle2 size={15} style={{ color: project.accentColor, opacity: 0.8 }} />
                                                    <span>{feature}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="project-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2.5rem' }}>
                                            {project.tags.map((tag) => (
                                                <span key={tag} className="tag" style={{
                                                    background: 'rgba(59, 130, 246, 0.1)',
                                                    border: '1px solid rgba(59, 130, 246, 0.2)',
                                                    color: 'var(--primary-blue)',
                                                    fontSize: '0.75rem',
                                                    fontWeight: 500,
                                                    padding: '0.35rem 1rem',
                                                    borderRadius: '99px'
                                                }}>
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="project-links" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: 'auto' }}>
                                            <a href={project.link} className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink size={18} /> Live Demo
                                            </a>
                                            <a href={project.github} className="btn btn-outline" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }} target="_blank" rel="noopener noreferrer">
                                                <Github size={18} /> Source Code
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
