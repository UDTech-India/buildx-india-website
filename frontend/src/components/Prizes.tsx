import { motion } from 'motion/react';
import { Trophy, Award, Medal } from 'lucide-react';

const prizes = [
  {
    rank: 'Winner',
    amount: 'Exciting Cash Prize',
    perks: ['Winner Certificate', 'Special Recognition', 'Direct Entry to Finals'],
    icon: Trophy,
    color: 'from-yellow-400 to-orange-500'
  },
  {
    rank: 'Runner Up',
    amount: 'Cash Prize + Perks',
    perks: ['Runner Up Certificate', 'Networking Opportunity', 'Tech Swags'],
    icon: Award,
    color: 'from-slate-300 to-slate-500'
  },
  {
    rank: '2nd Runner Up',
    amount: 'Cash Prize + Perks',
    perks: ['Certificate of Merit', 'Community Access', 'Mentorship'],
    icon: Medal,
    color: 'from-amber-600 to-amber-800'
  }
];

export default function Prizes() {
  return (
    <section className="py-24 px-6 bg-darker/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Prizes & <span className="text-gradient">Recognition</span></h2>
          <p className="text-slate-400">Rewarding the most innovative minds in the country.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {prizes.map((prize, idx) => (
            <motion.div
              key={prize.rank}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass p-8 rounded-3xl relative overflow-hidden group ${idx === 0 ? 'border-primary/50 scale-105 z-10' : ''}`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${prize.color} opacity-10 blur-3xl`} />
              
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${prize.color} flex items-center justify-center mb-6`}>
                <prize.icon className="text-white w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold mb-2">{prize.rank}</h3>
              <p className="text-primary font-display font-bold text-xl mb-6">{prize.amount}</p>

              <ul className="space-y-3">
                {prize.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-sm text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {perk}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block glass px-6 py-3 rounded-2xl border-white/5">
            <p className="text-sm text-slate-400">
              <span className="text-primary font-bold">Note:</span> All participants who submit valid projects will receive a participation certificate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
