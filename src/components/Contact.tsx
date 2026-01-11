import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    try {
      const response = await fetch("https://formspree.io/f/mqeezgzk", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact-section" style={{
      background: 'linear-gradient(to bottom, var(--bg-color), rgba(59, 130, 246, 0.05))',
      position: 'relative'
    }}>
      <div className="blur-blob blur-purple" style={{ bottom: '10%' }} />
      <div className="container">
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <h2 className="section-title text-left" style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '1rem' }}>Let’s build something great</h2>
            <p className="section-subtitle text-left mb-8" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
              Open to SDE internships, freelance work, and full-time roles. I'm a B.Tech student who loves solving problems with scalable code and AI.
            </p>

            <div className="contact-methods" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="contact-card glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                <div className="icon-box" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary-blue)', padding: '12px', borderRadius: '12px' }}><Mail size={24} /></div>
                <div>
                  <h4 className="method-label" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Email</h4>
                  <a className="method-value" href="mailto:aparna.singh2024@nst.rishihood.edu.in" style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)' }}>
                    aparna.singh2024@nst.rishihood.edu.in
                  </a>
                </div>
              </div>

              <div className="contact-card glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                <div className="icon-box" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '12px', borderRadius: '12px' }}><Phone size={24} /></div>
                <div>
                  <h4 className="method-label" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Phone</h4>
                  <p className="method-value" style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)' }}>+91 8189083800</p>
                </div>
              </div>

              <div className="contact-card glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                <div className="icon-box" style={{ background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-muted)', padding: '12px', borderRadius: '12px' }}><MapPin size={24} /></div>
                <div>
                  <h4 className="method-label" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Location</h4>
                  <p className="method-value" style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)' }}>India</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel contact-form"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              padding: '2.5rem',
              borderRadius: '24px'
            }}
            onSubmit={handleSubmit}
          >
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>Send me a message 🚀</h3>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Name</label>
              <input id="name" name="name" required className="form-input" style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-light)' }} placeholder="Your name" />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email</label>
              <input id="email" name="email" type="email" required className="form-input" style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-light)' }} placeholder="name@example.com" />
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Message</label>
              <textarea id="message" name="message" rows={4} required className="form-input resize-none" style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-light)', minHeight: '120px' }} placeholder="Tell me about your project..." />
            </div>

            <button type="submit" className="btn btn-primary w-full" style={{
              background: 'var(--primary-blue)',
              color: 'white',
              padding: '1rem',
              borderRadius: '12px',
              width: '100%',
              fontWeight: 600,
              fontSize: '1rem',
              marginTop: '1rem'
            }}>
              Send Message
            </button>

            {status === "success" && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-500 text-sm mt-4 text-center">
                Message sent successfully! I’ll reply within 24–48 hours.
              </motion.p>
            )}

            {status === "error" && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm mt-4 text-center">
                Something went wrong. Please try again later.
              </motion.p>
            )}
          </motion.form>

        </div>
      </div>
    </section>
  );
}
