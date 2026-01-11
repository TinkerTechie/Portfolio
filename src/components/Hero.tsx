import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1]
            } as any,
        },
    };

    return (
        <section id="home" className="hero-section" style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4rem 0'
        }}>
            <div className="container hero-container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                <motion.div
                    className="hero-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '2rem'
                    }}
                >
                    <motion.div variants={itemVariants} className="profile-image-wrapper">
                        <div style={{
                            width: '180px',
                            height: '180px',
                            borderRadius: '50%',
                            padding: '4px',
                            background: 'linear-gradient(135deg, var(--primary-blue), var(--primary-purple))',
                            boxShadow: '0 0 40px rgba(59, 130, 246, 0.3)',
                            margin: '0 auto'
                        }}>
                            <img
                                src={profileImg}
                                alt="Aparna Singh"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    border: '4px solid var(--bg-card)'
                                }}
                            />
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <div className="hero-badge" style={{
                            background: 'rgba(59, 130, 246, 0.1)',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                            padding: '0.5rem 1.5rem',
                            borderRadius: '30px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            marginBottom: '1rem'
                        }}>
                            <span style={{ fontSize: '1rem' }}>👋</span>
                            <span style={{ color: 'var(--primary-blue)', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.5px' }}>HELLO! I'M APARNA</span>
                        </div>

                        <h1 className="hero-title" style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            lineHeight: 1.1,
                            marginBottom: '1rem',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: 800
                        }}>
                            Full-Stack <span className="gradient-text">Developer</span>
                        </h1>

                        <p className="hero-subtitle" style={{
                            color: 'var(--text-secondary)',
                            fontSize: '1.125rem',
                            lineHeight: 1.6,
                            maxWidth: '600px',
                            margin: '0 auto'
                        }}>
                            B.Tech student specialized in building scalable web apps and AI systems. Solving hard problems with code.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants} className="hero-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <a href="#work" className="btn btn-primary">
                            <span>View Projects</span>
                            <ArrowRight size={18} />
                        </a>
                        <a href="#contact" className="btn btn-outline">
                            Contact Me
                        </a>
                    </motion.div>

                    <motion.div variants={itemVariants} className="hero-stats" style={{
                        display: 'flex',
                        gap: '2rem',
                        marginTop: '1rem',
                        borderTop: '1px solid var(--border-light)',
                        paddingTop: '2rem'
                    }}>
                        {[
                            { number: '200+', label: 'LeetCode' },
                            { number: '3+', label: 'Projects' },
                            { number: 'Open', label: 'Source' }
                        ].map((stat, i) => (
                            <div key={i} style={{ textAlign: 'center' }}>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{stat.number}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            <div className="blur-blob blur-purple" style={{ opacity: 0.5 }} />
        </section>
    );
}
