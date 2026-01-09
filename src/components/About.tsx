import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Zap, Users } from 'lucide-react';

const Counter = ({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { label: 'Projects Delivered', value: 250, suffix: '+' },
    { label: 'Happy Clients', value: 120, suffix: '+' },
    { label: 'Years Experience', value: 8, suffix: '+' },
  ];

  const principles = [
    {
      icon: Target,
      title: 'Precision Engineering',
      description: 'Every pixel, every line of code crafted with meticulous attention to detail',
    },
    {
      icon: Zap,
      title: 'Performance First',
      description: 'Lightning-fast experiences that keep users engaged and conversions high',
    },
    {
      icon: Users,
      title: 'User-Centric Design',
      description: 'Beautiful interfaces that feel intuitive and natural to every user',
    },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at center, #0b2e80 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Studio Snapshot
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0b2e80] to-transparent mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold mb-6">Crafting Digital Excellence</h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              At Ecraftz, we're more than a development studio—we're your strategic partner in
              digital transformation. We combine cutting-edge technology with timeless design
              principles to create products that don't just work, they inspire.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              From concept to deployment, we architect every detail with the precision of an
              engineer and the vision of an artist. Your success is our blueprint.
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative p-8 rounded-2xl border border-[#0b2e80]/50 bg-gradient-to-br from-[#0b2e80]/10 to-transparent backdrop-blur-sm overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0b2e80]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#0b2e80]/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#0b2e80]/20 rounded-full blur-3xl" />

              <div className="relative grid grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  >
                    <div className="text-4xl font-bold text-[#0b2e80] mb-2">
                      <Counter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              className="relative p-6 rounded-xl border border-[#0b2e80]/30 bg-black/40 backdrop-blur-sm group hover:border-[#0b2e80] transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-full bg-[#0b2e80]/20 flex items-center justify-center mb-4 group-hover:bg-[#0b2e80]/30 transition-colors">
                <principle.icon size={24} className="text-[#0b2e80]" />
              </div>
              <h4 className="text-xl font-semibold mb-2">{principle.title}</h4>
              <p className="text-gray-400">{principle.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
