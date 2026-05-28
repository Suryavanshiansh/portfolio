import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Navbar from './Navbar';
import WordsPullUp from './WordsPullUp';

export const Hero: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Framer Motion transition config
  const textTransition = {
    duration: 1.2,
    ease: [0.16, 1, 0.3, 1] as const,
    delay: 0.5,
  };

  const buttonTransition = {
    duration: 1.2,
    ease: [0.16, 1, 0.3, 1] as const,
    delay: 0.7,
  };

  return (
    <section className="relative h-screen w-full p-4 md:p-6 bg-black flex flex-col justify-between overflow-hidden">
      {/* Outer Inset Container */}
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden flex flex-col justify-between bg-zinc-950 border border-zinc-800">
        
        {/* Background Video */}
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />

        {/* Noise Overlay */}
        <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80 pointer-events-none" />

        {/* Hanging Navbar */}
        <Navbar />

        {/* Hero Content (Bottom-aligned) */}
        <div className="absolute bottom-0 left-0 right-0 w-full p-6 md:p-12 z-20 flex flex-col justify-end">
          <div className="grid grid-cols-12 gap-6 items-end w-full">
            
            {/* Giant Heading "Pharos Digital" */}
            <div className="col-span-12 lg:col-span-8 flex flex-col justify-end select-none">
              <div style={{ color: '#E1E0CC' }} className="w-full">
                <WordsPullUp
                  text="Pharos Digital"
                  showAsterisk={true}
                  className="text-[17vw] sm:text-[18vw] md:text-[14vw] lg:text-[11vw] xl:text-[10vw] 2xl:text-[9.5vw] font-medium leading-[0.82] tracking-[-0.07em] font-sans text-left uppercase"
                />
              </div>
            </div>

            {/* Description + CTA Column */}
            <div className="col-span-12 lg:col-span-4 flex flex-col justify-end items-start gap-6 pb-2 lg:pl-6">
              {/* Description Paragraph */}
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={textTransition}
                className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.25] font-light max-w-sm"
              >
                Pharos Digital is a creative incubator bound by passion and hunger to unlock potential through intelligence, automation, and futuristic digital experiences.
              </motion.p>

              {/* Pill CTA Button */}
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={buttonTransition}
                onClick={scrollToContact}
                className="group flex items-center bg-primary hover:bg-[#eae8db] text-black rounded-full pl-6 pr-2 py-2 font-medium text-sm sm:text-base transition-all duration-300 gap-2 hover:gap-4 shadow-lg shadow-black/30 border border-white/10"
              >
                <span>Let's Build the Future</span>
                <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                </div>
              </motion.button>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
