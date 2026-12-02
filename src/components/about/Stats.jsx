import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { STATS_DATA } from './aboutData';
import { Card } from '../common/Card';

export const Stats = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-8">
      {STATS_DATA.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: idx * 0.08 }}
        >
          <Card className="text-center py-6 border border-slate-800 hover:border-blue-500/40">
            <div className="text-3xl sm:text-4xl font-black gradient-text mb-1">
              {stat.prefix || ''}
              {inView ? <CountUp end={stat.value} decimals={stat.value % 1 !== 0 ? 2 : 0} duration={2} /> : 0}
              {stat.suffix}
            </div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {stat.label}
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default Stats;
