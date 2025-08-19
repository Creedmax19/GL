import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Leaf, Zap, TreePine, Recycle, Award, TrendingUp } from 'lucide-react';

const SustainabilityCommitment = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [electricFleetPercent, setElectricFleetPercent] = useState(0);
  const [co2Offset, setCo2Offset] = useState(0);
  const [treesPlanted, setTreesPlanted] = useState(0);
  const [renewableEnergy, setRenewableEnergy] = useState(0);

  // Animated counters
  useEffect(() => {
    if (inView) {
      const timer1 = setTimeout(() => {
        let count = 0;
        const interval = setInterval(() => {
          count += 1;
          setElectricFleetPercent(count);
          if (count >= 87) clearInterval(interval);
        }, 20);
      }, 500);

      const timer2 = setTimeout(() => {
        let count = 0;
        const interval = setInterval(() => {
          count += 0.2;
          setCo2Offset(count);
          if (count >= 12) clearInterval(interval);
        }, 50);
      }, 800);

      const timer3 = setTimeout(() => {
        let count = 0;
        const interval = setInterval(() => {
          count += 50;
          setTreesPlanted(count);
          if (count >= 2500) clearInterval(interval);
        }, 30);
      }, 1100);

      const timer4 = setTimeout(() => {
        let count = 0;
        const interval = setInterval(() => {
          count += 1;
          setRenewableEnergy(count);
          if (count >= 94) clearInterval(interval);
        }, 25);
      }, 1400);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, [inView]);

  const commitments = [
    {
      icon: Zap,
      title: 'Electric Fleet',
      value: `${electricFleetPercent}%`,
      description: 'Zero-emission delivery vehicles',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Leaf,
      title: 'CO₂ Offset',
      value: `${co2Offset.toFixed(1)}K`,
      suffix: 'tons',
      description: 'Carbon neutralized annually',
      color: 'from-emerald-400 to-teal-500',
    },
    {
      icon: TreePine,
      title: 'Trees Planted',
      value: `${treesPlanted.toLocaleString()}+`,
      description: 'Forest restoration projects',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: Recycle,
      title: 'Renewable Energy',
      value: `${renewableEnergy}%`,
      description: 'Solar and wind powered operations',
      color: 'from-blue-400 to-cyan-500',
    },
  ];

  const initiatives = [
    {
      title: 'Carbon Neutral Deliveries',
      description: 'Every delivery is offset through verified carbon credits and renewable energy use.',
      icon: Leaf,
      progress: 100,
    },
    {
      title: 'Biodegradable Packaging',
      description: 'All packaging materials are compostable within 90 days of disposal.',
      icon: Recycle,
      progress: 95,
    },
    {
      title: 'Solar-Powered Facilities',
      description: 'Our warehouses and offices run on 100% renewable solar energy.',
      icon: Zap,
      progress: 88,
    },
    {
      title: 'Reforestation Program',
      description: 'One tree planted for every 10 deliveries completed through our platform.',
      icon: TreePine,
      progress: 92,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
              Sustainability Commitment
            </span>
          </h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Leading the industry in environmental responsibility and sustainable business practices
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {commitments.map((commitment, index) => (
            <motion.div
              key={commitment.title}
              className="relative group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 text-center border border-slate-700 group-hover:border-emerald-500/50 transition-all duration-300">
                <motion.div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${commitment.color} mb-6`}
                  animate={inView ? { rotate: [0, 360] } : {}}
                  transition={{ duration: 2, delay: 0.5 + index * 0.2 }}
                >
                  <commitment.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-4xl font-bold text-white mb-2">
                  {commitment.value}
                  {commitment.suffix && <span className="text-2xl text-emerald-400 ml-1">{commitment.suffix}</span>}
                </h3>

                <h4 className="text-lg font-semibold text-emerald-400 mb-2">{commitment.title}</h4>
                <p className="text-slate-300 text-sm">{commitment.description}</p>

                {/* Animated background glow */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${commitment.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Initiatives */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {initiatives.map((initiative, index) => (
            <motion.div
              key={initiative.title}
              className="bg-slate-800/70 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 * index }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                    <initiative.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <h4 className="text-lg font-semibold text-white mb-2">{initiative.title}</h4>
                  <p className="text-slate-300 mb-4">{initiative.description}</p>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-grow bg-slate-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 to-lime-500"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${initiative.progress}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                      ></motion.div>
                    </div>
                    <span className="text-emerald-400 font-semibold text-sm">{initiative.progress}%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tree Growing Animation */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="relative inline-block">
            <motion.div
              className="text-6xl"
              animate={inView ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              🌱
            </motion.div>
            
            <motion.div
              className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs px-2 py-1 rounded-full"
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Growing!
            </motion.div>
          </div>
          
          <p className="text-emerald-200 mt-4 max-w-2xl mx-auto">
            Every delivery contributes to our reforestation efforts. Together, we're building a greener future, one package at a time.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SustainabilityCommitment;