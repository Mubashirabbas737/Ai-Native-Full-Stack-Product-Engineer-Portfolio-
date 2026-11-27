'use client';
import { useState } from 'react';
import { Send, Linkedin, Github, Mail, Download } from 'lucide-react';
import { profile } from '@/data/profile';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Please write at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    // Placeholder — wire up /api/contact with Resend when ready
    await new Promise((r) => setTimeout(r, 1000));
    setStatus('error'); // Honest: not configured yet
  };

  const contactLinks = [
    { icon: Mail, label: 'Email', value: 'contact@mubashirabbas.dev', href: profile.email },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/mubashir-abbas', href: profile.linkedin },
    { icon: Github, label: 'GitHub', value: 'github.com/mubashirabbas', href: profile.github },
  ];

  return (
    <section id="contact" className="section-padding max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-cyan-400/60 text-sm font-semibold uppercase tracking-widest mb-3">Get In Touch</p>
        <h2
          className="text-4xl sm:text-5xl font-bold text-white mb-5"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Have a Product Idea?{' '}
          <span className="bg-gradient-to-r from-[#00E5FF] to-[#67EEFF] bg-clip-text text-transparent">
            Let&apos;s Build It.
          </span>
        </h2>
        <p className="text-white/50 text-lg max-w-2xl mx-auto">
          Whether you&apos;re building a new software product, improving an existing application or looking for an
          AI-native full-stack product engineer, let&apos;s connect.
        </p>
        <div className="flex items-center justify-center gap-4 mt-8">
          <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-cyan-500/40" />
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-cyan-500/40" />
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-10 items-start">
        {/* Left — contact info */}
        <div className="lg:col-span-2 space-y-5">
          {contactLinks.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-4 glass-card glass-card-hover rounded-2xl p-5 group"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/25 transition-colors flex-shrink-0">
                <Icon size={20} />
              </div>
              <div>
                <p className="text-white/40 text-xs font-medium mb-0.5">{label}</p>
                <p className="text-white/80 text-sm font-semibold group-hover:text-[#00E5FF] transition-colors">
                  {value}
                </p>
              </div>
            </a>
          ))}

          <a
            href={profile.resume}
            download
            className="flex items-center gap-4 glass-card glass-card-hover rounded-2xl p-5 group"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white/50 group-hover:border-cyan-500/40 group-hover:text-[#00E5FF] transition-all flex-shrink-0">
              <Download size={20} />
            </div>
            <div>
              <p className="text-white/40 text-xs font-medium mb-0.5">Resume</p>
              <p className="text-white/80 text-sm font-semibold group-hover:text-[#00E5FF] transition-colors">
                Download CV / Resume
              </p>
            </div>
          </a>
        </div>

        {/* Right — form */}
        <div className="lg:col-span-3 glass-card rounded-3xl p-6 sm:p-8">
          <h3
            className="text-white font-bold text-xl mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Send a Message
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/60 focus:bg-cyan-500/5 transition-all"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/60 focus:bg-cyan-500/5 transition-all"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
              </div>
            </div>

            <input
              type="text"
              placeholder="Company (optional)"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/60 focus:bg-cyan-500/5 transition-all"
            />

            <div>
              <textarea
                rows={5}
                placeholder="Your message... *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/60 focus:bg-cyan-500/5 transition-all resize-none"
              />
              {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00CCEB] text-black font-semibold text-sm hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-200 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {status === 'sending' ? 'Sending…' : 'Send Message'}
              <Send size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>

            {status === 'error' && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25">
                <p className="text-amber-300 text-sm">
                  Email delivery is not yet configured. Please reach me directly at{' '}
                  <a href={profile.email} className="underline hover:text-amber-200">contact@mubashirabbas.dev</a>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
