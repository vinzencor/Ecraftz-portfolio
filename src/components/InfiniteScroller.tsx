import { useState } from 'react';
import { motion } from 'framer-motion';

const capabilities = [
  'Web Engineering',
  'UI/UX Systems',
  'Brand Identity',
  'Mobile Apps',
  'Cloud & DevOps',
  'AI Integration',
  'Maintenance',
  'Consulting',
];

const InfiniteScroller = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const duplicatedCapabilities = [...capabilities, ...capabilities];

  return (
    <div className="relative overflow-hidden py-8 border-y border-[#0b2e80]/30">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none z-10" />

      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{
          x: hoveredIndex !== null ? '-50%' : ['-50%', '0%'],
        }}
        transition={{
          x: {
            duration: hoveredIndex !== null ? 0 : 30,
            repeat: Infinity,
            ease: 'linear',
          },
        }}
      >
        {duplicatedCapabilities.map((capability, index) => (
          <div
            key={index}
            className="flex items-center gap-12"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <motion.div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#0b2e80]/50 bg-black/40 backdrop-blur-sm cursor-pointer"
              animate={{
                scale: hoveredIndex === index ? 1.1 : 1,
                boxShadow:
                  hoveredIndex === index
                    ? '0 0 20px rgba(11, 46, 128, 0.6)'
                    : '0 0 0px rgba(11, 46, 128, 0)',
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-sm font-medium tracking-wide">{capability}</span>
            </motion.div>
            <div className="w-2 h-2 rounded-full bg-[#0b2e80] animate-pulse" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default InfiniteScroller;
