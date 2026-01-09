import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Smartphone, Palette, Cloud, Brain, Settings } from 'lucide-react';
import InfiniteScroller from './InfiniteScroller';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    {
      icon: Code,
      title: 'Web Engineering',
      description: 'Custom web applications built with modern frameworks and best practices for scalability and performance.',
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile experiences that users love and businesses depend on.',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed with user psychology and conversion optimization in mind.',
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      description: 'Robust infrastructure and deployment pipelines that scale with your business growth.',
    },
    {
      icon: Brain,
      title: 'AI Integration',
      description: 'Intelligent features powered by machine learning to give your product a competitive edge.',
    },
    {
      icon: Settings,
      title: 'Consulting',
      description: 'Strategic guidance and technical expertise to help you make the right technology decisions.',
    },
  ];

  return (
    <section id="services" className="relative py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(45deg, #0b2e80 1px, transparent 1px),
              linear-gradient(-45deg, #0b2e80 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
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
              What We Build
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0b2e80] to-transparent mx-auto mb-6" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Full-stack solutions engineered for the modern digital landscape
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0b2e80]/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 border border-[#0b2e80]/0 group-hover:border-[#0b2e80] rounded-xl transition-all duration-500" />

              <motion.div
                className="relative p-8 rounded-xl border border-[#0b2e80]/30 bg-black/40 backdrop-blur-sm h-full"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#0b2e80]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <motion.div
                  className="w-16 h-16 rounded-xl bg-[#0b2e80]/20 flex items-center justify-center mb-6 group-hover:bg-[#0b2e80]/30 transition-colors"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon size={32} className="text-[#0b2e80]" />
                </motion.div>

                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#0b2e80] to-transparent group-hover:w-full transition-all duration-500" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <InfiniteScroller />
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
