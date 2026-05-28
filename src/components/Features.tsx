import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle';

interface FeatureCardProps {
  number: string;
  title: string;
  iconUrl: string;
  items: { title: string; desc: string }[];
}

const FeatureCard: React.FC<FeatureCardProps> = ({ number, title, iconUrl, items }) => {
  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      className="relative overflow-hidden w-full h-full rounded-2xl md:rounded-[1.8rem] bg-[#212121] border border-zinc-800/80 p-6 md:p-8 flex flex-col justify-between group transition-all duration-300 hover:border-primary/30 min-h-[420px] lg:min-h-0"
    >
      <div>
        {/* Small Image Icon */}
        <img
          src={iconUrl}
          alt={title}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover mb-6 border border-zinc-700/50 group-hover:border-primary/30 transition-colors duration-300"
        />

        {/* Title and Number */}
        <div className="flex justify-between items-baseline mb-6">
          <h3 style={{ color: '#E1E0CC' }} className="text-lg sm:text-xl font-bold tracking-tight">
            {title}
          </h3>
          <span className="text-xs sm:text-sm text-gray-500 font-mono">
            {number}
          </span>
        </div>

        {/* Checklist Items */}
        <ul className="flex flex-col gap-4">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <div className="bg-primary/10 rounded-full p-0.5 mt-0.5 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-semibold text-[#E1E0CC]/90">
                  {item.title}
                </span>
                <span className="text-[11px] sm:text-xs text-gray-400 leading-normal mt-0.5">
                  {item.desc}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Learn More link */}
      <a
        href="https://github.com/Suryavanshiansh"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs text-gray-400 group-hover:text-primary transition-colors duration-300 font-medium tracking-wide mt-8 pt-4 border-t border-zinc-800/60"
      >
        <span>Learn more</span>
        <ArrowRight className="w-3.5 h-3.5 transform -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </motion.div>
  );
};

export const Features: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const videoCardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const featureItemsCard1 = [
    { title: "Machine Learning Models", desc: "Custom neural networks and predictive analytics." },
    { title: "Computer Vision", desc: "Real-time object detection and classification." },
    { title: "NLP Integration", desc: "Large Language Models and cognitive agents." },
    { title: "Smart Automation", desc: "Automated workflows and decision pipelines." }
  ];

  const featureItemsCard2 = [
    { title: "Advanced Music Bots", desc: "High-quality audio streaming with interactive commands." },
    { title: "Smart Moderation", desc: "Automated spam filtering and group management." },
    { title: "Custom Webhooks", desc: "Webhook triggers and live database tracking." }
  ];

  const featureItemsCard3 = [
    { title: "Glassmorphic UIs", desc: "High-end layout design with depth and shadow layering." },
    { title: "Motion & Physics", desc: "Framer Motion integrations and interactive scroll effects." },
    { title: "Fluid Responsive Layouts", desc: "Designs that look stunning from mobile screens to 4K displays." }
  ];

  return (
    <section id="features" className="relative min-h-screen bg-black py-24 px-4 md:px-12 flex flex-col justify-center overflow-hidden">
      {/* Background Noise overlay */}
      <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-overlay pointer-events-none z-0" />

      {/* Header section */}
      <div className="text-center mb-16 sm:mb-20 z-10 flex flex-col gap-3">
        <WordsPullUpMultiStyle
          segments={[{ text: "Studio-grade workflows for visionary creators.", className: "text-[#E1E0CC]" }]}
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight"
        />
        <WordsPullUpMultiStyle
          segments={[{ text: "Built for pure vision. Powered by art.", className: "text-gray-500" }]}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light"
        />
      </div>

      {/* 4-column Card Grid */}
      <motion.div
        ref={containerRef}
        variants={gridVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:h-[500px] gap-4 z-10 w-full max-w-7xl mx-auto"
      >
        
        {/* Card 1 - Video Card (Innovation Hub) */}
        <motion.div
          variants={videoCardVariants}
          className="relative overflow-hidden w-full h-full rounded-2xl md:rounded-[1.8rem] bg-[#212121] border border-zinc-800/80 p-6 md:p-8 flex flex-col justify-end group min-h-[300px] lg:min-h-0"
        >
          {/* Card background video */}
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
          />
          {/* Card gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none z-10" />

          {/* Card contents */}
          <div className="relative z-20 flex flex-col gap-2">
            <span className="text-primary text-[10px] uppercase tracking-widest font-medium">
              Featured Showcase
            </span>
            <h3 style={{ color: '#E1E0CC' }} className="text-xl md:text-2xl font-bold tracking-tight">
              Innovation Hub.
            </h3>
            <p className="text-xs text-gray-300 font-light leading-relaxed max-w-[240px]">
              A cinematic space for interactive demos, automation tests, and custom project previews.
            </p>
          </div>
        </motion.div>

        {/* Card 2 - AI Projects */}
        <FeatureCard
          number="01"
          title="AI Projects"
          iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85"
          items={featureItemsCard1}
        />

        {/* Card 3 - Telegram Bots */}
        <FeatureCard
          number="02"
          title="Telegram Bots"
          iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85"
          items={featureItemsCard2}
        />

        {/* Card 4 - Web Experiences */}
        <FeatureCard
          number="03"
          title="Web Experiences"
          iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85"
          items={featureItemsCard3}
        />

      </motion.div>
    </section>
  );
};

export default Features;
