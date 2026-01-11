import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    Home,
    Briefcase,
    Code,
    Mail,
    Github,
    Linkedin,
    Twitter,
    Menu,
    X,
    ChevronRight,
    Award
} from 'lucide-react';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
            if (window.innerWidth >= 1024) setIsOpen(true);
            else setIsOpen(false);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleNavClick = (href: string, e: React.MouseEvent) => {
        if (isMobile) setIsOpen(false);

        // If it's the projects link, use router navigation
        if (href === '/projects') {
            e.preventDefault();
            navigate('/projects');
            return;
        }

        // If it's a hash link and we're not on home page, navigate home first
        if (href.startsWith('#') && location.pathname !== '/') {
            e.preventDefault();
            navigate('/');
            setTimeout(() => {
                const element = document.querySelector(href);
                element?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
            return;
        }

        // If on home page and hash link, just scroll
        if (href.startsWith('#')) {
            e.preventDefault();
            const element = document.querySelector(href);
            element?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { name: 'Home', icon: <Home size={20} />, href: '#home' },
        { name: 'Projects', icon: <Briefcase size={20} />, href: '/projects' },
        { name: 'Skills', icon: <Code size={20} />, href: '#skills' },
        { name: 'Certificates', icon: <Award size={20} />, href: '#certificates' },
        { name: 'Contact', icon: <Mail size={20} />, href: '#contact' },
    ];

    const socialLinks = [
        { icon: <Github size={18} />, href: 'https://github.com/TinkerTechie' },
        { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/in/aparna-singh15147a324/' },
        { icon: <Twitter size={18} />, href: 'https://twitter.com' },
    ];

    const sidebarVariants: any = {
        open: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 30 } },
        closed: { x: "-100%", opacity: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
    };

    return (
        <>
            <button
                className="mobile-toggle-btn"
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    top: '20px',
                    right: '20px',
                    zIndex: 100,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-light)',
                    padding: '10px',
                    borderRadius: '12px',
                    color: 'var(--text-main)',
                    display: isMobile ? 'flex' : 'none',
                    boxShadow: 'var(--card-shadow)'
                }}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <AnimatePresence mode='wait'>
                {(isOpen || !isMobile) && (
                    <motion.aside
                        className="sidebar glass-panel"
                        initial={isMobile ? "closed" : "open"}
                        animate="open"
                        exit="closed"
                        variants={sidebarVariants}
                        style={{
                            width: '260px',
                            height: 'calc(100vh - 40px)',
                            position: 'fixed',
                            top: '20px',
                            left: '20px',
                            borderRadius: '20px',
                            border: '1px solid var(--border-light)',
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '2rem',
                            zIndex: 50,
                            backgroundColor: 'rgba(20, 20, 20, 0.95)',
                            overflowY: 'auto'
                        }}
                    >
                        <div className="sidebar-header" style={{ marginBottom: '2rem', textAlign: 'center' }}>
                            <div
                                className="logo-box"
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    background: 'var(--gradient-blue-purple)',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1rem',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    fontSize: '1.5rem',
                                    boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)'
                                }}
                            >
                                AS
                            </div>
                            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>Aparna Singh</h1>
                            <p style={{ fontSize: '0.875rem', background: 'rgba(59, 130, 246, 0.1)', display: 'inline-block', padding: '4px 12px', borderRadius: '12px', color: 'var(--primary-blue)' }}>
                                Full-Stack Dev
                            </p>
                        </div>

                        <div style={{ height: '1px', background: 'var(--border-light)', width: '100%', marginBottom: '2rem' }} />

                        <nav className="sidebar-nav" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="nav-item"
                                    onClick={(e) => handleNavClick(item.href, e)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '12px 16px',
                                        borderRadius: '12px',
                                        color: 'var(--text-secondary)',
                                        transition: 'all 0.3s ease',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                                        e.currentTarget.style.color = 'var(--text-main)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.color = 'var(--text-secondary)';
                                    }}
                                >
                                    <span style={{ color: 'var(--primary-blue)' }}>{item.icon}</span>
                                    <span style={{ fontWeight: 500 }}>{item.name}</span>
                                    <ChevronRight size={16} style={{ marginLeft: 'auto', opacity: 0.5 }} />
                                </a>
                            ))}
                        </nav>

                        <div className="sidebar-footer" style={{ marginTop: '2rem' }}>
                            <div className="social-links" style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                                {socialLinks.map((social, idx) => (
                                    <a
                                        key={idx}
                                        href={social.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-secondary)',
                                            transition: 'all 0.3s',
                                            border: '1px solid var(--border-light)'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'var(--primary-blue)';
                                            e.currentTarget.style.color = 'white';
                                            e.currentTarget.style.transform = 'translateY(-3px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                                            e.currentTarget.style.color = 'var(--text-secondary)';
                                            e.currentTarget.style.transform = 'translateY(0)';
                                        }}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>
        </>
    );
}
