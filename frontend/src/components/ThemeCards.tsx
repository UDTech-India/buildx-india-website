import { motion } from 'motion/react';
import { Brain, Globe, Shield, Cpu, Zap, Lightbulb } from 'lucide-react';

const themes = [
  {
    title: 'AI & Machine Learning',
    description: 'Build intelligent systems that learn and adapt to solve complex problems.',
    icon: Brain,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Web & App Development',
    description: 'Create seamless, scalable, and high-performance digital experiences.',
    icon: Globe,
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Blockchain',
    description: 'Develop decentralized solutions for security, transparency, and trust.',
    icon: Shield,
    color: 'from-orange-500 to-red-500'
  },
  {
    title: 'Internet of Things (IoT)',
    description: 'Connect the physical world with smart, data-driven hardware solutions.',
    icon: Cpu,
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Cybersecurity',
    description: 'Protect the digital frontier with innovative security frameworks.',
    icon: Zap,
    color: 'from-indigo-500 to-blue-500'
  },
  {
    title: 'Open Innovation',
    description: 'Have a unique idea? Build anything that creates a positive impact.',
    icon: Lightbulb,
    color: 'from-yellow-500 to-orange-500'
  }
];

export default function ThemeCards() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="py-24 px-6 bg-darker/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Hackathon <span className="text-gradient">Themes</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Choose a track that excites you and build something extraordinary.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {themes.map((theme, idx) => (
            <motion.div
              key={theme.title}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="relative glass p-8 rounded-3xl group border-white/5 hover:border-primary/50 transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${theme.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-${theme.color.split('-')[1]}/50 transition-all duration-500`}>
                <theme.icon className="text-white w-7 h-7 relative z-10" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors relative z-10">{theme.title}</h3>
              <p className="text-slate-400 leading-relaxed relative z-10">
                {theme.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
