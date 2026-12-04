import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, MapPin, Copy, Check, Send, ChevronRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lastSentDetails, setLastSentDetails] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '4a5bea39-2c32-4120-afda-fda6ee04e34a',
          name: formData.name,
          email: formData.email,
          subject: `[Portfolio Inquiry] ${formData.subject}`,
          message: formData.message,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setLastSentDetails({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
        });
        setFormSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        alert(`Something went wrong. Please email me directly at ${personalInfo.email}`);
      }
    } catch {
      alert(`Network error. Please email me directly at ${personalInfo.email}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-white dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7] py-20 sm:py-24 border-t border-black/[0.05] dark:border-white/[0.08]"
    >
      <div className="max-w-[980px] mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#6e6e73] dark:text-[#86868b]">
            Contact
          </p>
          <h2 className="mt-2 text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.08]">
            Let&apos;s connect.
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-[#6e6e73] dark:text-[#a1a1a6]">
            Available for software engineering internships, technical collaborations, and full-stack or AI project inquiries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] p-5 border border-black/[0.04] dark:border-white/[0.07]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-[#0071e3] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#6e6e73] dark:text-[#86868b]">
                      Direct Email
                    </div>
                    <div className="text-sm font-semibold break-all mt-0.5">
                      {personalInfo.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-full bg-white dark:bg-[#2c2c2e] text-[#6e6e73] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                  aria-label="Copy email"
                  title="Copy email"
                >
                  {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>
              <div className="mt-3 pt-3 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between text-xs">
                <span className="text-[#6e6e73] dark:text-[#86868b]">
                  {copied ? 'Copied to clipboard' : 'Preferred channel'}
                </span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[#0066cc] dark:text-[#2997ff] hover:underline inline-flex items-center"
                >
                  Compose <ChevronRight size={13} />
                </a>
              </div>
            </div>

            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] p-5 border border-black/[0.04] dark:border-white/[0.07] hover:border-[#0071e3]/40 transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <Linkedin size={18} className="text-[#0071e3] shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#6e6e73] dark:text-[#86868b]">
                    LinkedIn
                  </div>
                  <div className="text-sm font-semibold group-hover:text-[#0066cc] dark:group-hover:text-[#2997ff] transition-colors">
                    linkedin.com/in/{personalInfo.linkedin}
                  </div>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#86868b]" />
            </a>

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] p-5 border border-black/[0.04] dark:border-white/[0.07] hover:border-[#0071e3]/40 transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <Github size={18} className="text-[#1d1d1f] dark:text-[#f5f5f7] shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#6e6e73] dark:text-[#86868b]">
                    GitHub
                  </div>
                  <div className="text-sm font-semibold group-hover:text-[#0066cc] dark:group-hover:text-[#2997ff] transition-colors">
                    github.com/{personalInfo.github}
                  </div>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#86868b]" />
            </a>

            <div className="rounded-2xl bg-[#f5f5f7] dark:bg-[#161617] p-5 border border-black/[0.04] dark:border-white/[0.07] flex items-center gap-3">
              <MapPin size={18} className="text-[#0071e3] shrink-0" />
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#6e6e73] dark:text-[#86868b]">
                  Location
                </div>
                <div className="text-sm font-semibold">
                  {personalInfo.college} · Jaipur, India
                </div>
              </div>
            </div>
          </div>

          {/* Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.05] dark:border-white/[0.08] p-6 sm:p-8">
              <h3 className="text-lg font-semibold tracking-[-0.015em]">
                Direct Inquiry
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#6e6e73] dark:text-[#86868b]">
                Send a message directly to {personalInfo.email}.
              </p>

              {formSubmitted && lastSentDetails ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 p-6 rounded-2xl bg-white dark:bg-[#1d1d1f] border border-emerald-500/30 text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-500 mx-auto flex items-center justify-center mb-3">
                    <Check size={18} />
                  </div>
                  <h4 className="text-base font-semibold">Inquiry received</h4>
                  <p className="mt-1 text-xs text-[#6e6e73] dark:text-[#86868b]">
                    Thank you, {lastSentDetails.name}. A response will be sent to {lastSentDetails.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setLastSentDetails(null);
                    }}
                    className="mt-5 px-5 py-2 rounded-full bg-[#0071e3] text-white text-xs font-normal"
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-[#6e6e73] dark:text-[#a1a1a6] mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#1d1d1f] border border-[#d2d2d7] dark:border-[#424245] text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3] transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-[#6e6e73] dark:text-[#a1a1a6] mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#1d1d1f] border border-[#d2d2d7] dark:border-[#424245] text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-[#6e6e73] dark:text-[#a1a1a6] mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Internship Opportunity / Technical Collaboration"
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#1d1d1f] border border-[#d2d2d7] dark:border-[#424245] text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3] transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-[#6e6e73] dark:text-[#a1a1a6] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details regarding the role, project, or timeline..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#1d1d1f] border border-[#d2d2d7] dark:border-[#424245] text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3] transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-sm font-normal transition-colors disabled:opacity-70"
                  >
                    {loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
