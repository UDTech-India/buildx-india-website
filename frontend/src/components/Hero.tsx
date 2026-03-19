import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Rocket, ArrowRight, Sparkles } from 'lucide-react';
import Countdown from './Countdown';
import Particles from './Particles';
import { useEffect } from 'react';
import logoImg from '@/src/assets/images/logo.jpeg';
import rulebookPdf from '@/src/assets/docs/BuildX India 2026.pdf';

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const dx = useSpring(mouseX, springConfig);
  const dy = useSpring(mouseY, springConfig);

  const rotateX = useTransform(dy, [-300, 300], [10, -10]);
  const rotateY = useTransform(dx, [-300, 300], [-10, 10]);

  const bgX = useTransform(dx, [-300, 300], [20, -20]);
  const bgY = useTransform(dy, [-300, 300], [20, -20]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX - innerWidth / 2);
      mouseY.set(clientY - innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden perspective-1000">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <Particles />
      
      <motion.div 
        style={{ x: bgX, y: bgY }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" 
      />
      <motion.div 
        style={{ x: useTransform(bgX, (v) => -v), y: useTransform(bgY, (v) => -v) }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000" 
      />

      {/* Futuristic Looping Graphic */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="w-[800px] h-[800px] border border-primary/30 rounded-full border-dashed"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute w-[600px] h-[600px] border border-secondary/20 rounded-full border-dashed"
        />
      </div>

      <motion.div 
        style={{ rotateX, rotateY }}
        className="max-w-7xl mx-auto px-6 pt-32 pb-48 relative z-10 text-center"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-primary text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          <span>National Level Online Hackathon</span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tight flex flex-col items-center gap-4"
        >
          <div className="relative w-24 h-24 md:w-32 md:h-32 mb-8 group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />
            <div className="relative w-full h-full rounded-3xl bg-black border border-white/10 p-4 flex items-center justify-center overflow-hidden shadow-2xl">
              <img 
                src={logoImg} 
                alt="BuildX India Logo" 
                className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
          <span>BuildX India <span className="text-gradient">2026</span></span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          A 24-hour national innovation challenge organized by UDTech India. 
          Unleash your creativity and build the future of technology.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center gap-12"
        >
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://unstop.com/o/mFoM1gk"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group overflow-hidden rounded-full p-[2px]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient" />
              <div className="btn-primary relative bg-black/80 backdrop-blur-sm border-none flex items-center gap-2 group-hover:bg-transparent transition-colors duration-500">
                Register Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={rulebookPdf} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-outline bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20"
            >
              View Rulebook
            </motion.a>
          </div>

          <Countdown />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 group cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary/60 font-black group-hover:text-primary transition-colors">Scroll</span>
        <div className="relative w-px h-16 bg-gradient-to-b from-primary via-primary/50 to-transparent overflow-hidden">
          <motion.div 
            animate={{ y: [0, 64, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-white to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
