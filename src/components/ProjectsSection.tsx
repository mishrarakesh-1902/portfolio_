import React from 'react';
import { motion } from 'framer-motion';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    number: '01',
    title: 'RideFlow: Real-Time Ride-Hailing Platform',
    category: 'REAL-TIME / GEOSPATIAL PLATFORM',
    description:
      'Architected a real-time ride-matching system using Socket.IO room-based broadcasting (per-user and per-booking rooms) and MongoDB 2dsphere geospatial indexing, replacing linear driver search with indexed proximity queries for scalable nearest-driver discovery.',
    githubUrl: 'https://github.com/mishrarakesh-1902/Rideflow',
    liveUrl: 'https://rideflow-qca6.onrender.com/',
    tech: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Razorpay',
      'JWT',
      'Helmet',
    ],
    metrics: [
      { label: 'PROXIMITY QUERY', value: '2dsphere Index' },
      { label: 'REAL-TIME HUB', value: 'Socket.IO Rooms' },
      { label: 'SECURITY LAYER', value: 'HMAC-SHA256' },
    ],
  },
  {
    number: '02',
    title: 'Wanderlust: Rental Booking Web Platform',
    category: 'FULL-STACK / RENTAL BOOKING',
    description:
      'A full-stack rental booking web application developed using Node.js and Express. Features property listing, full user authentication, location search and filtering, user reviews, and integrated Mapbox APIs for location visualization.',
    githubUrl: 'https://github.com/mishrarakesh-1902/wanderlust',
    liveUrl: 'https://majorproject-lg4r.onrender.com/',
    tech: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'EJS',
      'Mapbox',
      'HTML5',
      'CSS3',
    ],
    metrics: [
      { label: 'MAPBOX PROXIMITY', value: 'Mapbox API' },
      { label: 'VIEWS RENDER', value: 'EJS Templates' },
      { label: 'PERSISTENCE', value: 'NoSQL MongoDB' },
    ],
  },
  {
    number: '03',
    title: 'AI Tools Hub: Generative AI Platform',
    category: 'MERN / GENERATIVE AI',
    description:
      'A MERN stack platform integrating multiple generative AI services. Implements text generation workflows, automated AI text summarization, Stability AI API integrations for real-time text-to-image creation, and custom chatbot interfaces.',
    githubUrl: 'https://github.com/mishrarakesh-1902/AI_TOOL_HUB',
    liveUrl: 'https://ai-tools-hub-1.onrender.com/',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Stability AI API',
      'API Integration',
      'CSS3',
    ],
    metrics: [
      { label: 'STABILITY AI', value: 'Text-to-Image' },
      { label: 'ARCHITECTURE', value: 'MERN Stack' },
      { label: 'INTEGRATION', value: 'Serverless APIs' },
    ],
  },
  {
    number: '04',
    title: 'Apna Video Call: Real-Time Communication',
    category: 'WEBRTC / VIDEO STREAMING',
    description:
      'Developed a real-time peer-to-peer video calling and live chat application using the MERN stack. Integrates WebRTC for zero-latency peer connection, Socket.IO rooms for signaling, and a responsive custom UI for smooth communication.',
    githubUrl: 'https://github.com/mishrarakesh-1902/Apna-Video-Call',
    liveUrl: 'https://apna-video-call-1-3lr7.onrender.com/',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'WebRTC',
      'Socket.IO',
      'JavaScript',
      'CSS3',
    ],
    metrics: [
      { label: 'WEBRTC STREAMING', value: 'P2P Media' },
      { label: 'SIGNALING HUB', value: 'Socket.IO Rooms' },
      { label: 'AUTH LAYER', value: 'MERN Security' },
    ],
  },
  {
    number: '05',
    title: 'Traffic Detection System: Computer Vision',
    category: 'MACHINE LEARNING / COMPUTER VISION',
    description:
      'Used YOLOv4 and OpenCV to build an intelligent traffic monitoring system featuring real-time vehicle detection, lane mapping, and tracking, integrated with a Streamlit interface for live video analytics dashboards.',
    githubUrl: 'https://github.com/mishrarakesh-1902/traffic-detection',
    liveUrl: 'https://traffic-detection.streamlit.app/',
    tech: [
      'Python',
      'YOLOv4',
      'OpenCV',
      'Streamlit',
      'NumPy',
      'Pandas',
    ],
    metrics: [
      { label: 'OBJECT DETECTION', value: 'YOLOv4 Weights' },
      { label: 'FRAME PROCESSING', value: 'OpenCV Library' },
      { label: 'DASHBOARD', value: 'Streamlit UI' },
    ],
  },
  {
    number: '06',
    title: 'E-shopper: Online Shopping Platform',
    category: 'E-COMMERCE / WEB PLATFORM',
    description:
      'An online shopping platform built with Django. Implements a dynamic product listing inventory, persistent cart system, custom user authentication flow, and robust brand management via Django\'s built-in administration panel.',
    githubUrl: 'https://github.com/mishrarakesh-1902/e-commerce',
    liveUrl: 'https://e-commerce-4-l3fc.onrender.com/',
    tech: [
      'Python',
      'Django',
      'JavaScript',
      'SQLite',
      'HTML5',
      'CSS3',
    ],
    metrics: [
      { label: 'BRAND MANAGER', value: 'Django Admin' },
      { label: 'RELATIONAL DB', value: 'SQLite Local' },
      { label: 'ARCHITECTURE', value: 'MVC Framework' },
    ],
  },
  {
    number: '07',
    title: 'Farm Market: Smart Agriculture Web Platform',
    category: 'E-COMMERCE / MACHINE LEARNING',
    description:
      'Architected a full-stack Django marketplace connecting farmers to buyers. Built a Random Forest crop recommendation engine achieving 95.5% test accuracy across 22 crop classes, and re-engineered an XGBoost yield-prediction model to eliminate data leakage, achieving a validated R² of 0.93.',
    githubUrl: 'https://github.com/mishrarakesh-1902/Farm_Market',
    liveUrl: 'https://farm-market-1.onrender.com/',
    tech: [
      'Python',
      'Django',
      'React.js',
      'scikit-learn',
      'XGBoost',
      'Razorpay',
      'Cloudinary',
      'PostgreSQL',
    ],
    metrics: [
      { label: 'ML ACCURACY', value: '95.5% Precision' },
      { label: 'YIELD MODEL', value: '0.93 R² Validated' },
      { label: 'MEDIA PIPELINE', value: 'Cloudinary CDNs' },
    ],
  },
  {
    number: '08',
    title: 'PinakiTechLive: Corporate Web Platform',
    category: 'FREELANCE / PERFORMANCE OPTIMIZED',
    description:
      'Engineered a production corporate website end-to-end, achieving a 90+ Lighthouse performance score and sub-2.5s First Contentful Paint. Set up a secure GoDaddy CDN deployment pipeline with SSL/TLS and built a type-safe form validation layer.',
    githubUrl: 'https://github.com/mishrarakesh-1902/PinakiTechLive',
    liveUrl: 'https://pinakitechlive.com',
    tech: [
      'React 18',
      'TypeScript',
      'Vite',
      'Framer Motion',
      'React Query',
      'Zod',
      'React Hook Form',
      'GoDaddy',
    ],
    metrics: [
      { label: 'PERFORMANCE', value: '90+ Lighthouse' },
      { label: 'LOADING SPEED', value: 'Sub-2.5s FCP' },
      { label: 'FORM VALIDATION', value: 'Zod Type-Safe' },
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / FEATURED WORK
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ENGINEERED VALUE.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Scroll down to unfold the system architecture cards. Each platform was built to solve complex operational challenges.
          </p>
        </motion.div>

        {/* React Bits Stacking Deck */}
        {/* React Bits Stacking Deck */}
<ScrollStack
  itemDistance={20}
  itemScale={0.035}
  itemStackDistance={28}
  stackPosition="15%"
  scaleEndPosition="6%"
  baseScale={0.88}
  useWindowScroll={true}
>
          {projects.map((project) => (
            <ScrollStackItem key={project.title}>
              <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-8 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                        // ARCHITECTURE METRICS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#A8988B]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-3 border border-[#8C6D4F]/50 bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[10.5px] font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.05)]"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        <span>GITHUB</span>
                        <span className="text-xs">↗</span>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-3 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black text-[10.5px] font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          <span>LIVE DEMO</span>
                          <span className="text-xs">↗</span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

      </div>
    </section>
  );
};

export default ProjectsSection;