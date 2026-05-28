import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Copy, Check, Send } from 'lucide-react';
import WordsPullUp from './WordsPullUp';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const emailAddress = "suryavanshiansh2007@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative w-full bg-black py-24 px-4 md:px-12 flex flex-col items-center justify-between border-t border-zinc-900 overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="w-full max-w-6xl z-10 flex flex-col gap-16">
        
        {/* Top heading */}
        <div className="text-center md:text-left flex flex-col gap-2">
          <span className="text-primary text-[10px] uppercase tracking-[0.25em] font-medium">
            Get in touch
          </span>
          <div className="w-full">
            <WordsPullUp
              text="Let's Build the Future"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.0] text-[#E1E0CC] tracking-tight uppercase"
            />
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Quick Contact & Links (col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
              Have a project in mind, want to collaborate on AI development, or simply chat about Telegram bots? Reach out through the form or direct networks.
            </p>

            {/* Email Clipboard Card */}
            <div className="bg-[#101010] p-6 rounded-2xl border border-zinc-900 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 rounded-lg p-2.5 flex items-center justify-center text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Direct Email</span>
                  <span style={{ color: '#E1E0CC' }} className="text-xs sm:text-sm font-medium break-all select-all">
                    {emailAddress}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="bg-zinc-900 hover:bg-zinc-800 text-gray-400 hover:text-primary rounded-xl p-3 border border-zinc-800/80 transition-all duration-300 flex items-center justify-center shrink-0 active:scale-95"
                title="Copy email to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* GitHub Card */}
              <a
                href="https://github.com/Suryavanshiansh"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#101010] hover:bg-zinc-900 p-5 rounded-2xl border border-zinc-900 hover:border-primary/20 transition-all duration-300 flex flex-col gap-4 group"
              >
                <div className="bg-zinc-900 group-hover:bg-primary/10 rounded-xl p-2.5 w-fit flex items-center justify-center text-gray-400 group-hover:text-primary transition-all duration-300">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <h4 style={{ color: '#E1E0CC' }} className="text-sm font-semibold">GitHub</h4>
                  <span className="text-[11px] text-gray-500">@Suryavanshiansh</span>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/in/ansh-suryavanshi-661b95318/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#101010] hover:bg-zinc-900 p-5 rounded-2xl border border-zinc-900 hover:border-primary/20 transition-all duration-300 flex flex-col gap-4 group"
              >
                <div className="bg-zinc-900 group-hover:bg-primary/10 rounded-xl p-2.5 w-fit flex items-center justify-center text-gray-400 group-hover:text-primary transition-all duration-300">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <h4 style={{ color: '#E1E0CC' }} className="text-sm font-semibold">LinkedIn</h4>
                  <span className="text-[11px] text-gray-500">Ansh Suryavanshi</span>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form Card (col-span-7) */}
          <div className="lg:col-span-7 bg-[#101010] rounded-2xl p-6 sm:p-8 border border-zinc-900 flex flex-col">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    disabled={submitted}
                    className="bg-zinc-950/60 border border-zinc-900 focus:border-primary/30 text-[#E1E0CC] rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 w-full"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={submitted}
                    className="bg-zinc-950/60 border border-zinc-900 focus:border-primary/30 text-[#E1E0CC] rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 w-full"
                    placeholder="john@example.com"
                  />
                </div>

              </div>

              {/* Message field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  disabled={submitted}
                  rows={5}
                  className="bg-zinc-950/60 border border-zinc-900 focus:border-primary/30 text-[#E1E0CC] rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 w-full resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Submit / Success state */}
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs sm:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-medium"
                >
                  <Check className="w-4 h-4" />
                  <span>Thank you! Your message has been received. I'll get back to you shortly.</span>
                </motion.div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary hover:bg-[#eae8db] text-black font-semibold text-sm rounded-xl py-3.5 px-6 transition-all duration-300 flex items-center justify-center gap-2 border border-white/5 shadow-lg shadow-black/20 hover:gap-3 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}

            </form>
          </div>

        </div>

        {/* Footer info */}
        <div className="border-t border-zinc-900/60 pt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-light select-none">
          <span className="font-mono">© 2026 Pharos Digital. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Crafted by <a href="https://github.com/Suryavanshiansh" target="_blank" rel="noopener" className="hover:text-primary transition-colors text-gray-400 font-medium">Ansh Suryavanshi</a>
          </span>
        </div>

      </div>
    </section>
  );
};

export default Contact;
