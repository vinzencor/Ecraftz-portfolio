import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const blueprintRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (blueprintRef.current) {
      const path = blueprintRef.current;
      const length = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 3,
        ease: 'power2.inOut',
        delay: 0.5,
      });
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(#0b2e80 1px, transparent 1px),
              linear-gradient(90deg, #0b2e80 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-[#0b2e80]/20 rounded-full"
            style={{
              width: `${200 + i * 150}px`,
              height: `${200 + i * 150}px`,
              left: '50%',
              top: '50%',
              x: '-50%',
              y: '-50%',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          ref={blueprintRef}
          d="M 100 400 Q 400 200 800 400 T 1400 400"
          stroke="#0b2e80"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              Ecraftz
            </span>
            {' '}
            <span className="bg-gradient-to-r from-[#0b2e80] to-[#1e4db8] bg-clip-text text-transparent">
              Digital
            </span>
          </motion.h1>
        </motion.div>

        <motion.p
          className="text-sm sm:text-lg md:text-xl lg:text-2xl text-gray-400 mb-8 sm:mb-12 max-w-3xl mx-auto px-6 sm:px-8 leading-relaxed text-center flex-wrap"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Architecting premium digital experiences that <br></br>transform ideas into reality
        </motion.p>

        <motion.div
          className="w-full max-w-5xl relative overflow-hidden py-8 sm:py-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none z-10" />
          
          <motion.div
            className="flex gap-4 sm:gap-8 whitespace-nowrap"
            animate={{
              x: ['-50%', '0%'],
            }}
            transition={{
              x: {
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
          >
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-4 sm:gap-8">
                {['blueritt.avif', 'edsca.avif', 'envonix.avif', 'santorian.avif', 'tulah.avif'].map((image, index) => (
                  <motion.div
                    key={`${setIndex}-${index}`}
                    className="relative w-48 h-32 sm:w-64 sm:h-40 rounded-xl sm:rounded-2xl overflow-hidden border border-[#0b2e80]/30 hover:border-[#0b2e80] transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <img
                      src={`/${image}`}
                      alt={image.replace('.avif', '')}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </motion.div>
                ))}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} className="text-[#0b2e80]" />
        </motion.div> */}
      </div>
    </section>
  );
};

export default Hero;
