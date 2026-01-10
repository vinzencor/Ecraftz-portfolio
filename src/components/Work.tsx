import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

type Category = 'All' | 'Web' | 'App' | 'Branding';

interface Project {
  id: number;
  title: string;
  category: Category;
  description: string;
  image: string;
}

const Work = () => {
  const [activeFilter, setActiveFilter] = useState<Category>('All');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const projects: Project[] = [
    {
      id: 1,
      title: 'GetUG',
      category: 'App',
      description: 'Modern shopping experience with real-time inventory',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 2,
      title: 'Bestoption',
      category: 'App',
      description: 'AI-powered workout and nutrition companion',
      image: 'https://images.pexels.com/photos/4162481/pexels-photo-4162481.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 3,
      title: 'Qshop',
      category: 'App',
      description: 'Complete visual identity system',
      image: 'https://images.pexels.com/photos/3585097/pexels-photo-3585097.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 4,
      title: 'EzyPlus ERP',
      category: 'Web',
      description: 'Analytics platform for business intelligence',
      image: 'https://images.pexels.com/photos/7688465/pexels-photo-7688465.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 5,
      title: 'Spofit',
      category: 'App',
      description: 'Next-gen community platform',
      image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 6,
      title: 'Aswini',
      category: 'App',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    }, {
      id: 7,
      title: 'Dr.Mufassils',
      category: 'Branding',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    }, {
      id: 8,
      title: 'Exnol',
      category: 'Branding',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    }, {
      id: 9,
      title: 'Azka',
      category: 'Branding',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    }, {
      id: 10,
      title: 'Muckty',
      category: 'Branding',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 11,
      title: 'Santorian',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 12,
      title: 'Flyscanner',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 13,
      title: 'GameOn',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 14,
      title: 'MetaFIS',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 15,
      title: 'Clean air',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 16,
      title: 'Scribble Sense',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 17,
      title: 'Art Nouveau Decor',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 18,
      title: 'Keraman',
      category: 'Branding',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 19,
      title: 'D Care',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 20,
      title: 'Prakrithi Architects',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 21,
      title: 'Color Splash',
      category: 'Branding',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 22,
      title: 'RGC',
      category: 'Web',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 23,
      title: 'Edsca',
      category: 'Branding',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 24,
      title: 'Ishqat',
      category: 'Branding',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 25,
      title: 'Berlin Holidays',
      category: 'App',
      description: 'Multi-location brand consistency',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const categories: Category[] = ['All', 'Web', 'App', 'Branding'];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="relative py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, #0b2e80 0px, #0b2e80 1px, transparent 1px, transparent 50px),
              repeating-linear-gradient(90deg, #0b2e80 0px, #0b2e80 1px, transparent 1px, transparent 50px)
            `,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Selected Builds
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0b2e80] to-transparent mx-auto mb-6" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A showcase of our recent work across web, mobile, and branding
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-[#0b2e80] text-white shadow-lg shadow-[#0b2e80]/50'
                  : 'border border-[#0b2e80]/50 text-gray-400 hover:border-[#0b2e80] hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="relative group cursor-pointer rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ y: -10 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                </div>

                <motion.div
                  className="absolute inset-0 border-2 border-transparent group-hover:border-[#0b2e80] rounded-xl transition-all duration-500"
                  initial={{ pathLength: 0 }}
                  whileHover={{ pathLength: 1 }}
                />

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="inline-block px-3 py-1 bg-[#0b2e80] text-xs font-medium rounded-full mb-3">
                      {project.category}
                    </span>
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>

                  <motion.div
                    className="flex items-center gap-2 text-[#0b2e80] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ x: -20 }}
                    whileHover={{ x: 0 }}
                  >
                    View Case Study
                    <ExternalLink size={16} />
                  </motion.div>
                </div>

                <div className="absolute top-0 right-0 w-32 h-32 bg-[#0b2e80]/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Work;
