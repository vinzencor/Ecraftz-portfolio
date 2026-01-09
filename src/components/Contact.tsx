import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'mail@ecraftz.in',
      link: 'mailto:mail@ecraftz.in',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 7994971119',
      link: 'tel:+917994971119',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Ecraftz, 2nd Floor, Above Federal Bank, N.V Tower, Kallai Road Calicut, India',
      link: '#',
    },
  ];

  return (
    <section id="contact" className="relative py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, #0b2e80 1px, transparent 1px),
              radial-gradient(circle at 80% 50%, #0b2e80 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0b2e80]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Let's Design Something
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0b2e80] to-transparent mx-auto mb-6" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to bring your vision to life? Let's start a conversation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6 mb-12">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.title}
                  href={info.link}
                  className="flex items-center gap-4 p-6 rounded-xl border border-[#0b2e80]/30 bg-black/40 backdrop-blur-sm hover:border-[#0b2e80] transition-all duration-300 group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <div className="w-12 h-12 rounded-full bg-[#0b2e80]/20 flex items-center justify-center group-hover:bg-[#0b2e80]/30 transition-colors">
                    <info.icon size={24} className="text-[#0b2e80]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">{info.title}</div>
                    <div className="font-medium">{info.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              className="p-8 rounded-xl border border-[#0b2e80]/30 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-4">Why Choose Ecraftz?</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b2e80] mt-1">▸</span>
                  <span>Expert team with 8+ years of experience</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b2e80] mt-1">▸</span>
                  <span>Proven track record with 250+ successful projects</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b2e80] mt-1">▸</span>
                  <span>Transparent communication and agile process</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b2e80] mt-1">▸</span>
                  <span>Ongoing support and maintenance</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-6 py-4 rounded-xl border border-[#0b2e80]/30 bg-black/40 backdrop-blur-sm focus:border-[#0b2e80] focus:outline-none transition-all duration-300"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-6 py-4 rounded-xl border border-[#0b2e80]/30 bg-black/40 backdrop-blur-sm focus:border-[#0b2e80] focus:outline-none transition-all duration-300"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-6 py-4 rounded-xl border border-[#0b2e80]/30 bg-black/40 backdrop-blur-sm focus:border-[#0b2e80] focus:outline-none transition-all duration-300 resize-none"
                required
              />
            </motion.div>

            <motion.button
              type="submit"
              className="relative w-full px-8 py-4 bg-[#0b2e80] text-white rounded-xl font-medium overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Send Message
                <Send size={20} />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#1e4db8] to-[#0b2e80]"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
