import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import insightsLogo from '@/src/assets/images/insights.jpeg';
import binternzLogo from '@/src/assets/images/binternz.jpeg';
import unstopLogo from '@/src/assets/images/unstop.jpeg';
import interviewBuddyLogo from '@/src/assets/images/INTERVIEW BUDDY.jpeg';
import xyzLogo from '@/src/assets/images/xyz.jpg';
import n8nLogo from '@/src/assets/images/n8n.webp';
import certifyixLogo from '@/src/assets/images/certifix.webp';
import fuelerLogo from '@/src/assets/images/fueler.png';

const sponsorCategories = [
  {
    title: 'Gold Sponsor',
    sponsors: [
      { name: 'Thore Network Pvt. Ltd.', logo: insightsLogo, url: 'https://thorecoin.com' },
    ]
  },
  {
    title: 'Strategic Partners',
    isGrouped: true,
    subCategories: [
      {
        title: 'Powered By',
        sponsors: [
          { name: 'Unstop', logo: unstopLogo, url: '#' },
        ]
      },
      {
        title: 'Official Learning Partner',
        sponsors: [
          { name: 'Binternz', logo: binternzLogo, url: '#' },
        ]
      },
      {
        title: 'Domain Partner',
        sponsors: [
          { name: '.xyz', logo: xyzLogo, url: '#' },
        ]
      },
      {
        title: 'Cloud & Automation Partner',
        sponsors: [
          { name: 'n8n', logo: n8nLogo, url: '#' },
        ]
      },
      {
        title: 'Interview Partner',
        sponsors: [
          { name: 'Interview Buddy', logo: interviewBuddyLogo, url: '#' },
        ]
      },
      {
        title: 'Track Sponsor',
        sponsors: [
          { name: 'Certifyix', logo: certifyixLogo, url: '#' },
        ]
      },
      {
        title: 'In-kind Sponsor',
        sponsors: [
          { name: 'Fueler', logo: fuelerLogo, url: '#' },
        ]
      }
    ]
  }
];

export default function SponsorGrid() {
  return (
    <div className="space-y-32">
      {sponsorCategories.map((category, catIdx) => {
        if (category.isGrouped) {
          return (
            <div key={category.title} className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {category.subCategories?.map((sub, subIdx) => (
                <div key={sub.title} className="relative">
                  {/* Section Header */}
                  <div className="flex flex-col items-center mb-12">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      {sub.title}
                    </motion.div>
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                  </div>

                  <div className="grid grid-cols-1 gap-8">
                    {sub.sponsors.map((sponsor, idx) => (
                      <motion.a
                        key={sponsor.name}
                        href={sponsor.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 + subIdx * 0.2 }}
                        className="group relative"
                      >
                        {/* Dynamic Glow Background */}
                        <div className={`absolute -inset-4 bg-gradient-to-r ${
                          sub.title === 'Official Learning Partner'
                            ? 'from-emerald-500/20 via-teal-500/20 to-emerald-500/20'
                            : 'from-primary/10 via-secondary/10 to-primary/10'
                        } rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105`} />
                        
                        <div className={`relative glass p-10 rounded-[2.5rem] flex flex-col items-center text-center h-full transition-all duration-500 group-hover:-translate-y-3 ${
                          sub.title === 'Official Learning Partner'
                            ? 'border-emerald-500/20 bg-emerald-500/[0.02]'
                            : 'border-white/5 bg-white/[0.01]'
                        } group-hover:border-primary/40`}>
                          
                          {/* Tier Badge */}
                          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                            <div className={`px-6 py-2 rounded-2xl text-[11px] font-black uppercase tracking-[0.25em] text-black shadow-lg z-20 ${
                              sub.title === 'Official Learning Partner'
                                ? 'bg-gradient-to-r from-emerald-400 to-teal-600 shadow-[0_10px_20px_rgba(16,185,129,0.3)]'
                                : 'bg-gradient-to-r from-primary to-secondary shadow-[0_10px_20px_rgba(var(--primary-rgb),0.3)]'
                            }`}>
                              {sub.title}
                            </div>
                            <div className={`w-4 h-4 rotate-45 -mt-2 shadow-lg ${
                              sub.title === 'Official Learning Partner' ? 'bg-teal-600' : 'bg-secondary'
                            }`} />
                          </div>

                          {/* Logo Container */}
                          <div className="w-full aspect-[2/1] flex items-center justify-center mb-8 relative group-hover:scale-105 transition-transform duration-500">
                            <div className="absolute inset-0 bg-white/[0.03] rounded-3xl group-hover:bg-white/[0.07] transition-colors border border-white/5" />
                            <img
                              src={sponsor.logo}
                              alt={sponsor.name}
                              className="max-h-16 max-w-[70%] object-contain grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:brightness-110"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          
                          <div className="space-y-3">
                            <h4 className={`text-xl font-display font-bold tracking-tight ${
                              sub.title === 'Official Learning Partner'
                                ? 'text-emerald-500 group-hover:text-emerald-400'
                                : 'group-hover:text-primary'
                            } transition-colors`}>
                              {sponsor.name}
                            </h4>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-slate-400 transition-colors">
                              {sub.title}
                            </p>
                          </div>
                          
                          {/* Interactive Footer */}
                          <div className={`mt-8 pt-6 border-t border-white/5 w-full flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 ${
                            sub.title === 'Official Learning Partner'
                              ? 'text-emerald-500'
                              : 'text-primary'
                          }`}>
                            Explore Partnership
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                              sub.title === 'Official Learning Partner'
                                ? 'bg-emerald-500/10 group-hover:bg-emerald-500 group-hover:text-black'
                                : 'bg-primary/10 group-hover:bg-primary group-hover:text-white'
                            }`}>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </div>
                          </div>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        }

        return (
          <div key={category.title} className="relative">
            {/* Section Header */}
            <div className="flex flex-col items-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {category.title}
              </motion.div>
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            </div>

            <div className={`grid gap-8 ${
              category.title === 'Gold Sponsor' 
                ? 'grid-cols-1 max-w-3xl mx-auto' 
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}>
              {category.sponsors.map((sponsor, idx) => (
                <motion.a
                  key={sponsor.name}
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + catIdx * 0.2 }}
                  className="group relative"
                >
                  {/* Dynamic Glow Background */}
                  <div className={`absolute -inset-4 bg-gradient-to-r ${
                    category.title === 'Gold Sponsor' 
                      ? 'from-yellow-500/20 via-amber-500/20 to-yellow-500/20' 
                      : 'from-primary/10 via-secondary/10 to-primary/10'
                  } rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105`} />
                  
                  <div className={`relative glass p-12 rounded-[2.5rem] flex flex-col items-center text-center h-full transition-all duration-500 group-hover:-translate-y-3 ${
                    category.title === 'Gold Sponsor' 
                      ? 'border-yellow-500/20 bg-yellow-500/[0.02]' 
                      : 'border-white/5 bg-white/[0.01]'
                  } group-hover:border-primary/40`}>
                    
                    {/* Tier Badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                      <div className={`px-6 py-2 rounded-2xl text-[11px] font-black uppercase tracking-[0.25em] text-black shadow-lg z-20 ${
                        category.title === 'Gold Sponsor'
                          ? 'bg-gradient-to-r from-yellow-400 to-amber-600 shadow-[0_10px_20px_rgba(234,179,8,0.3)]'
                          : 'bg-gradient-to-r from-primary to-secondary shadow-[0_10px_20px_rgba(var(--primary-rgb),0.3)]'
                      }`}>
                        {category.title === 'Gold Sponsor' ? 'Premier Partner' : category.title}
                      </div>
                      <div className={`w-4 h-4 rotate-45 -mt-2 shadow-lg ${
                        category.title === 'Gold Sponsor' ? 'bg-amber-600' : 'bg-secondary'
                      }`} />
                    </div>

                    {/* Logo Container */}
                    <div className="w-full aspect-[2/1] flex items-center justify-center mb-10 relative group-hover:scale-105 transition-transform duration-500">
                      <div className="absolute inset-0 bg-white/[0.03] rounded-3xl group-hover:bg-white/[0.07] transition-colors border border-white/5" />
                      <img
                        src={sponsor.logo}
                        alt={sponsor.name}
                        className="max-h-20 max-w-[75%] object-contain grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:brightness-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className={`text-2xl font-display font-bold tracking-tight ${
                        category.title === 'Gold Sponsor' 
                          ? 'text-yellow-500 group-hover:text-yellow-400' 
                          : 'group-hover:text-primary'
                      } transition-colors`}>
                        {sponsor.name}
                      </h4>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-slate-400 transition-colors">
                        {category.title}
                      </p>
                    </div>
                    
                    {/* Interactive Footer */}
                    <div className={`mt-10 pt-8 border-t border-white/5 w-full flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 ${
                      category.title === 'Gold Sponsor'
                        ? 'text-yellow-500'
                        : 'text-primary'
                    }`}>
                      Explore Partnership
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        category.title === 'Gold Sponsor'
                          ? 'bg-yellow-500/10 group-hover:bg-yellow-500 group-hover:text-black'
                          : 'bg-primary/10 group-hover:bg-primary group-hover:text-white'
                      }`}>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>

                    {/* Decorative background text */}
                    <div className="absolute -bottom-4 -right-4 text-8xl font-black text-white/[0.02] select-none pointer-events-none group-hover:text-white/[0.04] transition-colors">
                      {idx + 1}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
