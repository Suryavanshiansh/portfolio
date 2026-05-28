import React from 'react';
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle';
import ScrollRevealText from './ScrollRevealText';

export const About: React.FC = () => {
  const headingSegments = [
    { text: "I am Ansh Suryavanshi,", className: "font-normal text-[#E1E0CC]" },
    { text: "an AI/ML developer.", className: "font-serif italic text-primary font-light tracking-wide mx-1 md:mx-2" },
    { text: "I have skills in building intelligent agents, automation pipelines, and immersive web apps.", className: "font-normal text-[#E1E0CC]" }
  ];

  const bioText = "I’m an AI/ML student passionate about building futuristic digital experiences and intelligent systems. I work on projects involving AI tools, Telegram bots, automation systems, and modern web development. I enjoy learning new technologies, experimenting with creative ideas, and building products that combine functionality with premium design aesthetics. My goal is to become a top developer and entrepreneur while constantly improving my technical and creative skills.";

  return (
    <section id="about" className="relative w-full bg-black py-20 px-4 md:px-12 flex items-center justify-center overflow-hidden">
      {/* Inner Centered Card */}
      <div className="bg-[#101010] w-full max-w-6xl rounded-[2rem] p-8 sm:p-12 md:p-24 border border-zinc-900 shadow-2xl flex flex-col items-center justify-center text-center">
        
        {/* Label */}
        <span className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium mb-8">
          Intelligence & Design
        </span>

        {/* Main Heading (Multi-style) */}
        <div className="w-full max-w-4xl mb-12 sm:mb-16">
          <WordsPullUpMultiStyle
            segments={headingSegments}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-6.5xl leading-[1.05] sm:leading-[1.0] font-sans text-center inline-flex flex-wrap justify-center"
          />
        </div>

        {/* Biography Paragraph with Scroll Opacity Reveal */}
        <div className="w-full max-w-3xl mt-6 border-t border-zinc-900/60 pt-8 sm:pt-12">
          <ScrollRevealText
            text={bioText}
            className="text-[#DEDBC8] text-sm sm:text-base md:text-lg leading-relaxed font-light text-center justify-center"
          />
        </div>

      </div>
    </section>
  );
};

export default About;
