/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Dumbbell, 
  Users, 
  Clock, 
  Trophy, 
  CheckCircle2, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Menu, 
  X, 
  ChevronRight, 
  Calculator, 
  Star,
  Send,
  MessageCircle,
  ArrowUp
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring, useInView } from 'motion/react';

// --- Components ---

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 text-center">
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-neon-blue font-display font-semibold tracking-widest uppercase text-sm mb-2"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-4xl md:text-5xl font-display font-bold ${light ? 'text-white' : 'text-white shadow-sm'}`}
    >
      {children}
    </motion.h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 80 }}
      viewport={{ once: true }}
      className="h-1 bg-neon-blue mx-auto mt-4 rounded-full"
    />
  </div>
);

const ProgramCard = ({ title, icon: Icon, description, index }: { title: string, icon: any, description: string, index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    className="glass p-8 rounded-2xl relative overflow-hidden group transition-all duration-300 hover:border-neon-blue/50"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon size={120} />
    </div>
    <div className="bg-neon-blue/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-neon-blue group-hover:bg-neon-blue group-hover:text-black transition-colors duration-300">
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-display font-bold mb-3">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
    <div className="mt-6 flex items-center text-neon-blue text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      LEARN MORE <ChevronRight size={16} className="ml-1" />
    </div>
  </motion.div>
);

const StatCard = ({ number, label, suffix = "+" }: { number: string, label: string, suffix?: string }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const target = parseInt(number);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setDisplayValue(target);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center p-6 glass rounded-2xl">
      <h3 className="text-4xl md:text-5xl font-display font-bold text-neon-blue mb-2">
        {displayValue}{suffix}
      </h3>
      <p className="text-gray-400 uppercase tracking-wider text-sm font-medium">{label}</p>
    </div>
  );
};

const MembershipCard = ({ title, price, features, mostPopular = false }: { title: string, price: string, features: string[], mostPopular?: boolean }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    className={`relative p-8 rounded-3xl flex flex-col h-full ${mostPopular ? 'glass ring-2 ring-neon-blue' : 'glass border border-white/5'}`}
  >
    {mostPopular && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-blue text-black font-bold text-xs px-4 py-1.5 rounded-full tracking-widest uppercase">
        BEST VALUE
      </div>
    )}
    <div className="mb-8">
      <h3 className="text-2xl font-display font-bold mb-2">{title}</h3>
      <div className="flex items-baseline">
        <span className="text-4xl font-display font-bold text-neon-blue">{price}</span>
        <span className="text-gray-400 ml-1">/membership</span>
      </div>
    </div>
    <ul className="space-y-4 mb-10 flex-grow">
      {features.map((f, i) => (
        <li key={i} className="flex items-center text-gray-300 text-sm">
          <CheckCircle2 size={18} className="text-neon-blue mr-3 flex-shrink-0" />
          {f}
        </li>
      ))}
    </ul>
    <button className={`w-full py-4 rounded-xl font-display font-bold tracking-widest transition-all duration-300 ${mostPopular ? 'bg-neon-blue text-black hover:bg-white neon-glow' : 'bg-white/10 text-white hover:bg-white hover:text-black'}`}>
      JOIN NOW
    </button>
  </motion.div>
);

const Loader = () => (
  <motion.div 
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-dark-bg flex flex-col items-center justify-center p-4"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        duration: 0.8,
        repeat: Infinity,
        repeatType: "reverse"
      }}
      className="mb-8"
    >
      <div className="relative">
        <Dumbbell size={80} className="text-neon-blue" />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-neon-blue rounded-full blur-3xl -z-10"
        />
      </div>
    </motion.div>
    <motion.h1 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-2xl font-display font-bold tracking-[0.3em] uppercase text-center"
    >
      City Fitness <span className="text-neon-blue leading-none">Centre</span>
    </motion.h1>
    <div className="w-48 h-1 bg-white/10 rounded-full mt-6 overflow-hidden">
      <motion.div 
        animate={{ width: ["0%", "100%", "0%"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="h-full bg-neon-blue"
      />
    </div>
  </motion.div>
);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bmi, setBmi] = useState<{ value: number, category: string } | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    const scrollHandler = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', scrollHandler);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', scrollHandler);
    };
  }, []);

  const calculateBMI = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const weight = parseFloat(formData.get('weight') as string);
    const height = parseFloat(formData.get('height') as string) / 100;

    if (weight > 0 && height > 0) {
      const value = weight / (height * height);
      let category = "";
      if (value < 18.5) category = "Underweight";
      else if (value < 25) category = "Healthy weight";
      else if (value < 30) category = "Overweight";
      else category = "Obese";
      setBmi({ value: parseFloat(value.toFixed(1)), category });
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Membership', href: '#membership' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="relative">
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {/* Hero Background Elements */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-neon-blue/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-neon-blue/5 blur-[120px] rounded-full" />
      </div>

      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-neon-blue origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-dark-bg/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="p-2 glass rounded-lg text-neon-blue group-hover:scale-110 transition-transform">
              <Dumbbell size={24} />
            </div>
            <span className="text-xl md:text-2xl font-display font-black tracking-tighter uppercase">
              CITY <span className="text-neon-blue">FITNESS</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-display font-bold uppercase tracking-widest text-gray-300 hover:text-neon-blue transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-neon-blue text-black text-sm font-display font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-white hover:scale-105 transition-all duration-300 neon-glow"
            >
              Start Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 top-[73px] bg-dark-bg/98 backdrop-blur-2xl z-40 lg:hidden flex flex-col items-center justify-center space-y-8"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-2xl font-display font-bold uppercase tracking-[0.2em]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                className="bg-neon-blue text-black font-display font-bold uppercase tracking-widest px-10 py-4 rounded-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Join Now
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/60 via-dark-bg/40 to-dark-bg z-10" />
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover" 
            alt="Gym Background"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
             <span className="text-neon-blue font-display font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
              Evolution Starts Here
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-black uppercase leading-[0.9] tracking-tighter mb-6">
              Build <span className="text-neon-blue">Strength.</span><br />
              <span className="relative">
                Transform Life.
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute bottom-2 left-0 h-2 bg-neon-blue/30 -z-10"
                />
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 font-medium mb-10 leading-relaxed">
              Best Fitness Gym in Sail City, Ranchi. Experience premium workout environment with world-class equipment and certified guidance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#membership" className="w-full sm:w-auto bg-neon-blue text-black font-display font-bold uppercase tracking-widest px-10 py-5 rounded-full hover:bg-white hover:scale-105 transition-all duration-300 neon-glow">
                Join Now
              </a>
              <a href="#contact" className="w-full sm:w-auto glass text-white font-display font-bold uppercase tracking-widest px-10 py-5 rounded-full hover:bg-white/20 transition-all duration-300">
                Free Trial
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
            <StatCard number="300" label="Active Members" />
            <StatCard number="5" label="Expert Trainers" />
            <StatCard number="6" label="Days Open" />
            <StatCard number="1000" label="Transformations" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass relative">
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c64b5a5b?q=80&w=2070&auto=format&fit=crop" 
                className="w-full h-full object-cover" 
                alt="Trainer"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl hidden md:block max-w-xs"
            >
              <p className="text-neon-blue font-display font-bold text-sm uppercase mb-2">Our Mission</p>
              <p className="text-sm text-gray-300 leading-relaxed">
                To create a fitness revolution in Ranchi by providing a space where discipline meets transformation.
              </p>
            </motion.div>
          </motion.div>

          <div>
            <SectionHeading subtitle="Who We Are">About City Fitness Centre</SectionHeading>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Located in the heart of Sail City, Ranchi, City Fitness Centre is more than just a gym. 
              We are a community of fitness enthusiasts dedicated to pushing limits and achieving results. 
              Our state-of-the-art facility is designed for everyone, from beginners to professional athletes.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Trophy, title: "Certified Trainers", desc: "Get guided by the best in Ranchi." },
                { icon: Clock, title: "Flexible Timing", desc: "Open 6 days with early & late hours." },
                { icon: Dumbbell, title: "Modern Equipment", desc: "Imported latest fitness machinery." },
                { icon: Users, title: "Friendly Vibe", desc: "Safe & professional environment." }
              ].map((item, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="bg-neon-blue/10 p-3 rounded-lg text-neon-blue h-fit">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.02 }}
              className="mt-12 inline-flex items-center space-x-4 bg-white/5 border border-white/10 px-8 py-4 rounded-xl hover:bg-neon-blue hover:text-black transition-all group"
            >
              <span className="font-display font-bold tracking-widest uppercase">Explore Our Facility</span>
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="What We Offer">Training Programs</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProgramCard 
              index={0}
              title="Weight Training" 
              icon={Dumbbell} 
              description="Build solid muscle and increase core strength with our extensive free-weights section."
            />
            <ProgramCard 
              index={1}
              title="Fat Loss" 
              icon={Clock} 
              description="Science-based high intensity layouts to torch calories and improve metabolism."
            />
            <ProgramCard 
              index={2}
              title="Muscle Gain" 
              icon={Trophy} 
              description="Hypertrophy specialized routines designed for peak physical mass and definition."
            />
            <ProgramCard 
              index={3}
              title="Cardio Training" 
              icon={Users} 
              description="Enhance heart health and endurance with our premium cardio zone equipment."
            />
            <ProgramCard 
              index={4}
              title="Personal Training" 
              icon={Users} 
              description="One-on-one sessions tailored specifically to your body and fitness objectives."
            />
            <ProgramCard 
              index={5}
              title="Women Fitness" 
              icon={CheckCircle2} 
              description="Dedicated guidance and safe space designed specifically for female fitness goals."
            />
            <ProgramCard 
              index={6}
              title="Beginner Program" 
              icon={Calculator} 
              description="New to gym? We provide a step-by-step foundation to start your journey right."
            />
            <ProgramCard 
              index={7}
              title="Functional Workout" 
              icon={Dumbbell} 
              description="Improve everyday mobility and power with our cross-functional training area."
            />
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Meet The Experts">Our Professional Trainers</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Coach Aryan", 
                role: "Lead Strength Coach", 
                exp: "8+ Years Experience",
                img: "https://images.unsplash.com/photo-1548691905-57c36cc8d935?q=80&w=2069&auto=format&fit=crop"
              },
              { 
                name: "Trainer Rahul", 
                role: "Body Recomposition Expert", 
                exp: "5+ Years Experience",
                img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
              },
              { 
                name: "Coach Sneha", 
                role: "Functional & Yoga Expert", 
                exp: "6+ Years Experience",
                img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((trainer, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative rounded-3xl overflow-hidden aspect-[3/4]"
              >
                <img 
                  src={trainer.img} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                  alt={trainer.name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-neon-blue font-display font-bold uppercase text-xs tracking-widest mb-1">{trainer.role}</p>
                  <h3 className="text-2xl font-display font-bold mb-2">{trainer.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{trainer.exp}</p>
                  
                  <div className="flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                    <a href="#" className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-neon-blue hover:text-black transition-colors"><Instagram size={14} /></a>
                    <a href="#" className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-neon-blue hover:text-black transition-colors"><Facebook size={14} /></a>
                    <a href="#" className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-neon-blue hover:text-black transition-colors"><Twitter size={14} /></a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="py-24 bg-white/[0.02] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Join Our Community">Membership Plans</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <MembershipCard 
              title="Monthly Plan" 
              price="₹999" 
              features={[
                "Unisex Gym Access",
                "Basic Workout Guidance",
                "Lockers & Showers",
                "Cardio Access",
                "Steam Room (Sundays)"
              ]}
            />
            <MembershipCard 
              title="Yearly Plan" 
              price="₹7999" 
              mostPopular={true}
              features={[
                "Save Over ₹4000!",
                "Unlimited Gym Access",
                "Monthly Diet Chart",
                "Advanced Training Plans",
                "2 Free Personal Sessions",
                "All Facility Access"
              ]}
            />
            <MembershipCard 
              title="Quarterly Plan" 
              price="₹2499" 
              features={[
                "3 Months Full Access",
                "Performance Tracking",
                "Full Equipment Access",
                "Expert Support",
                "Community Events"
              ]}
            />
          </div>
        </div>
      </section>

      {/* BMI Calculator */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass rounded-[3rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <span className="text-neon-blue font-display font-bold tracking-widest uppercase text-xs mb-4 flex items-center">
                <Calculator size={16} className="mr-2" /> Health Check
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">Know Your <span className="text-neon-blue">BMI</span> Score</h2>
              <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                Your body mass index (BMI) is a measure of body fat based on height and weight that applies to adult men and women. Use our interactive tool to see where you stand.
              </p>
              
              <form onSubmit={calculateBMI} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-wider text-gray-500">Weight (kg)</label>
                    <input 
                      name="weight" 
                      type="number" 
                      placeholder="e.g. 70" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-wider text-gray-500">Height (cm)</label>
                    <input 
                      name="height" 
                      type="number" 
                      placeholder="e.g. 175" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                      required
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-neon-blue text-black font-display font-bold uppercase tracking-widest py-5 rounded-xl hover:bg-white hover:scale-[1.02] transition-all active:scale-95 shadow-xl"
                >
                  Calculate Now
                </button>
              </form>
            </div>
            
            <div className="bg-neon-blue/5 p-10 md:p-16 flex flex-col justify-center items-center text-center border-l border-white/5">
              <AnimatePresence mode="wait">
                {bmi ? (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="space-y-4"
                  >
                    <p className="text-gray-400 uppercase tracking-widest font-bold">Your Result</p>
                    <div className="text-8xl font-display font-black text-neon-blue">{bmi.value}</div>
                    <p className="text-2xl font-display font-bold text-white mb-8">{bmi.category}</p>
                    <div className="max-w-xs mx-auto p-4 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-sm text-gray-400 leading-relaxed italic">
                        {bmi.category === "Healthy weight" 
                          ? "Great job! Keep maintaining your lifestyle." 
                          : "Start your transformation with us today!"}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="waiting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-32 h-32 rounded-full border-4 border-dashed border-neon-blue/20 flex items-center justify-center mb-6">
                      <Calculator size={48} className="text-neon-blue/20" />
                    </div>
                    <p className="text-gray-500 font-display font-bold tracking-widest uppercase">Result will appear here</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Real People Real Results">Transformations</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { 
                name: "Vikram S.", 
                story: "Lost 18kg in just 6 months through disciplined training and expert diet plan.",
                title: "Fat Loss Journey",
                img: "https://images.unsplash.com/photo-1548691905-57c36cc8d935?q=80&w=2069&auto=format&fit=crop"
              },
              { 
                name: "Anjali P.", 
                story: "Gained significant strength and toned her physique for her wedding transformation.",
                title: "Muscle Toning Success",
                img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass rounded-3xl overflow-hidden group"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={item.img} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    alt={item.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-neon-blue text-black font-bold text-xs px-3 py-1 rounded">BEFORE / AFTER</div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-display font-bold mb-2">{item.name} - <span className="text-neon-blue">{item.title}</span></h3>
                  <p className="text-gray-400 mb-0 leading-relaxed italic">"{item.story}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="What They Say">Member Reviews</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "John Doe", text: "Friendly trainers and top-notch equipment. Best gym in Sail City area hands down!", rating: 5 },
              { name: "Priya Sharma", text: "Very clean gym and safe environment for women. The personal training is excellent.", rating: 5 },
              { name: "Sandeep Gupta", text: "Affordable plans and very knowledgeable coaches. Highly recommended for beginners.", rating: 5 }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-2xl relative"
              >
                <div className="flex text-neon-blue mb-4">
                  {[...Array(item.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{item.text}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center text-neon-blue font-bold mr-3">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm">{item.name}</h4>
                    <p className="text-xs text-gray-500">Verified Member</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-white/[0.02]">
        <div className="max-width-7xl mx-auto px-6">
          <SectionHeading subtitle="Our Facility">Gym Gallery</SectionHeading>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1574673004408-16493466a9b8?q=80&w=1935&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1583454110551-21f2fa2ec617?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1974&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop"
            ].map((url, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 0.98, opacity: 0.8 }}
                className="aspect-square rounded-2xl overflow-hidden glass cursor-zoom-in"
              >
                <img src={url} className="w-full h-full object-cover" alt="Gym" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Get In Touch">Contact Us</SectionHeading>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-display font-bold mb-8">Ready to <span className="text-neon-blue">Transform?</span></h3>
              <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                Visit us today or drop a message to start your fitness journey. We're here to help you achieve your goals in the best environment in Ranchi.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-neon-blue/10 rounded-xl flex items-center justify-center text-neon-blue mr-6 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg mb-1">Our Location</h4>
                    <p className="text-gray-400">Sail City, New Pundag, Ranchi, Jharkhand</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-neon-blue/10 rounded-xl flex items-center justify-center text-neon-blue mr-6 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg mb-1">Call Anytime</h4>
                    <p className="text-gray-400">+91 78705 66163</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <a href="tel:+917870566163" className="flex-1 bg-neon-blue text-black font-display font-bold uppercase tracking-widest py-4 rounded-xl text-center hover:bg-white transition-all">
                    Call Now
                  </a>
                  <a 
                    href="https://wa.me/917870566163?text=Hi,%20I'm%20interested%20in%20joining%20City%20Fitness%20Centre.%20Please%20provide%20more%20details." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] text-white font-display font-bold uppercase tracking-widest py-4 rounded-xl text-center hover:opacity-90 transition-all flex items-center justify-center"
                  >
                    <MessageCircle size={20} className="mr-2" /> WhatsApp
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-12 aspect-video rounded-3xl overflow-hidden glass relative border border-white/5 grayscale">
                <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-8">
                  <MapPin size={40} className="text-neon-blue mb-4 opacity-50" />
                  <p className="text-gray-500 font-display font-bold uppercase tracking-widest">Interactive Map Placeholder</p>
                  <p className="text-xs text-gray-600 mt-2">Sail City, New Pundag, Ranchi</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[3rem] border border-white/5"
            >
              <h4 className="text-2xl font-display font-bold mb-8">Send a Message</h4>
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-gray-500">Full Name</label>
                  <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-gray-500">Phone Number</label>
                  <input type="tel" placeholder="+91 00000 00000" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-gray-500">Your Goal</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-neon-blue transition-all appearance-none cursor-pointer">
                    <option className="bg-dark-bg">Weight Loss</option>
                    <option className="bg-dark-bg">Muscle Gain</option>
                    <option className="bg-dark-bg">Personal Training</option>
                    <option className="bg-dark-bg">General Fitness</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-gray-500">Message</label>
                  <textarea rows={4} placeholder="Tell us more..." className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-neon-blue transition-all resize-none"></textarea>
                </div>
                <button className="w-full bg-white text-black font-display font-bold uppercase tracking-widest py-5 rounded-xl hover:bg-neon-blue transition-all flex items-center justify-center group shadow-xl">
                  Send Message <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <a href="#home" className="flex items-center space-x-2 mb-6">
                <Dumbbell size={28} className="text-neon-blue" />
                <span className="text-2xl font-display font-black tracking-tighter uppercase">CITY <span className="text-neon-blue">FITNESS</span></span>
              </a>
              <p className="text-gray-500 leading-relaxed mb-8">
                Premium fitness facility dedicated to helping you achieve your physical peak in Ranchi.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-all"><Twitter size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {navLinks.slice(0, 4).map(link => (
                  <li key={link.name}><a href={link.href} className="text-gray-500 hover:text-neon-blue transition-colors">{link.name}</a></li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-6">Support</h4>
              <ul className="space-y-4">
                {navLinks.slice(4).map(link => (
                  <li key={link.name}><a href={link.href} className="text-gray-500 hover:text-neon-blue transition-colors">{link.name}</a></li>
                ))}
                <li><a href="#" className="text-gray-500 hover:text-neon-blue transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h4>
              <p className="text-gray-500 mb-6 text-sm">Subscribe to get fitness tips and special offers directly.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email" className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-blue" />
                <button className="bg-neon-blue text-black p-3 rounded-lg hover:bg-white transition-all"><Send size={18} /></button>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6 text-center">
            <p className="text-gray-600 text-sm">
              &copy; {new Date().getFullYear()} City Fitness Centre Ranchi. All Rights Reserved.
            </p>
            <p className="text-gray-600 text-xs tracking-widest uppercase">
              Designed for Excellence
            </p>
          </div>
        </div>
      </footer>

      {/* Floating CTA (Mobile) */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden flex gap-4">
        <a 
          href="https://wa.me/917870566163?text=Hi,%20I'm%20interested%20in%20joining%20City%20Fitness%20Centre.%20Please%20provide%20more%20details." 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 glass bg-[#25D366]/20 border-[#25D366]/30 text-white font-display font-bold uppercase tracking-widest py-4 rounded-2xl flex items-center justify-center backdrop-blur-xl"
        >
          <MessageCircle size={20} className="mr-2" /> WhatsApp
        </a>
        <a href="tel:+917870566163" className="flex-1 bg-neon-blue text-black font-display font-bold uppercase tracking-widest py-4 rounded-2xl flex items-center justify-center neon-glow">
          <Phone size={20} className="mr-2" /> Call
        </a>
      </div>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-6 z-40 w-12 h-12 glass rounded-full flex items-center justify-center text-neon-blue hover:bg-neon-blue hover:text-black transition-all shadow-2xl"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
