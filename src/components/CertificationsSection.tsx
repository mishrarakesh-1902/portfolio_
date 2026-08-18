import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verifyLink: string;
  badgeCode: string;
  color: string;
}

const certificationsList: Certification[] = [
  {
    id: '01',
    title: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    issuer: 'Amazon Web Services (AWS)',
    date: '2026',
    verifyLink: 'https://www.credly.com/badges/316f1feb-cf92-4da4-8968-62bea195e595/public_url',
    badgeCode: 'AWS-SAA-C03',
    color: '#FF9900',
  },
  {
    id: '02',
    title: 'Oracle Cloud Infrastructure 2025 Certified Developer Professional',
    issuer: 'Oracle University',
    date: '2025',
    verifyLink: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=2C95DAFA6372A97BACC32D6A4932E233CF2011672E7B0A6EC96AC1240834CFB5',
    badgeCode: 'OCI-DEV-PRO',
    color: '#F80000',
  },
  {
    id: '03',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: '2026',
    verifyLink: 'https://www.credly.com/badges/fe44c7fb-c268-44ae-87d8-8931842e4d49',
    badgeCode: 'AWS-CLF-C02',
    color: '#00A1E0',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const CertificationCard: React.FC<{ cert: Certification; index: number }> = ({ cert }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [15, -15]), { damping: 20, stiffness: 180 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-15, 15]), { damping: 20, stiffness: 180 });

  const shineX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), { damping: 25, stiffness: 200 });
  const shineY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), { damping: 25, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => setHovered(true);

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const cardEntranceVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 80, 
      rotateX: 45, 
      rotateY: -10,
      filter: 'blur(8px)' 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      rotateY: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 1.1,
        ease: [0.16, 1, 0.3, 1],
      }
    }
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardEntranceVariants}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative p-6 rounded-sm border border-[#8C6D4F]/30 bg-[#0E0C0A]/90 hover:border-[#D4AF37] hover:shadow-[0_20px_50px_rgba(212,175,55,0.08)] backdrop-blur-xl h-72 flex flex-col justify-between overflow-hidden group cursor-pointer transition-colors duration-500"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [shineX, shineY],
            ([x, y]) => `radial-gradient(circle 180px at ${x}% ${y}%, rgba(255,255,255,0.12) 0%, rgba(212,175,55,0.04) 50%, transparent 100%)`
          ),
        }}
      />

      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
        <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#D4AF37]" />
        <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#D4AF37]" />
        <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#D4AF37]" />
        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#D4AF37]" />
        
        <motion.div 
          animate={hovered ? { y: ['-10%', '110%'] } : { y: '-10%' }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="absolute left-0 right-0 h-[1px] bg-[#D4AF37]/20 shadow-[0_0_8px_#D4AF37] pointer-events-none"
        />
      </div>

      <div className="flex items-center justify-between border-b border-[#8C6D4F]/20 pb-3 z-10">
        <span className="text-[10px] font-mono tracking-[0.2em] text-[#8C6D4F] group-hover:text-[#D4AF37] transition-colors">
          {cert.badgeCode}
        </span>
        <span 
          className="text-xs font-mono font-bold"
          style={{ color: cert.color }}
        >
          // {cert.id}
        </span>
      </div>

      <div className="my-auto pt-4 pb-2 z-10" style={{ transform: 'translateZ(20px)' }}>
        <h3 
          className="text-2xl sm:text-3xl font-light text-white tracking-wide uppercase leading-tight group-hover:text-[#F7E7C4] transition-colors"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          {cert.title}
        </h3>
        <p 
          className="text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#A8988B] mt-2"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {cert.issuer} <span className="text-[#8C6D4F] mx-1.5">•</span> {cert.date}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[#8C6D4F]/10 z-10">
        <a 
          href={cert.verifyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-[9.5px] font-semibold tracking-[0.25em] uppercase py-2 px-3 border border-[#8C6D4F]/30 bg-[#120F0C] text-[#E8D7C5] group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] transition-all duration-300 relative overflow-hidden"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <span className="relative z-10">VERIFY CREDENTIAL</span>
          <span className="text-xs relative z-10">↗</span>
        </a>
      </div>
    </motion.div>
  );
};

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative w-screen bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black py-24 lg:py-32 px-6 sm:px-12 lg:px-20 overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute top-1/4 right-1/4 w-[32rem] h-[32rem] bg-[#D4AF37]/5 rounded-full blur-[160px] pointer-events-none animate-pulse duration-[8s]" />
      <div className="absolute bottom-1/4 left-1/4 w-[28rem] h-[28rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none animate-pulse duration-[10s]" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            05 / CREDENTIALS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              CERTIFIED CAPABILITIES.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              VERIFIED SYSTEMS.
            </span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {certificationsList.map((cert, index) => (
            <CertificationCard key={cert.id} cert={cert} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationsSection;
