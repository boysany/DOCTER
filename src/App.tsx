/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Heart, 
  Video, 
  FileText, 
  Smartphone, 
  LayoutDashboard, 
  Bell, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  ShieldCheck, 
  Play,
  Calendar,
  ChevronRight,
  Menu,
  X,
  Facebook,
  Twitter,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  Quote
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  HowItWorksPage, 
  FeaturesPage, 
  ForDoctorsPage, 
  ForPatientsPage, 
  PricingPage, 
  ContactPage,
  GenericPage 
} from './components/Pages';

// --- Shared Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; 
  className?: string; 
  [key: string]: any;
}) => {
  const baseStyles = 'px-6 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 cursor-pointer text-sm';
  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700',
    secondary: 'bg-slate-900 text-white hover:bg-black',
    outline: 'border border-slate-200 text-slate-800 hover:bg-slate-50',
    ghost: 'text-slate-600 hover:text-primary-600'
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionHeading = ({ 
  label, 
  title, 
  subtitle, 
  centered = false 
}: { 
  label: string; 
  title: string; 
  subtitle?: string; 
  centered?: boolean; 
}) => (
  <div className={`mb-12 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}>
    <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
      <div className="w-4 h-4 bg-primary-600 rounded-sm" />
      <span className="text-primary-600 font-bold tracking-wider text-xs uppercase px-1">{label}</span>
    </div>
    <h2 className="text-4xl md:text-5xl font-sans mb-6 leading-tight text-slate-900 font-extrabold tracking-tight">{title}</h2>
    {subtitle && <p className="text-slate-600 text-lg leading-relaxed">{subtitle}</p>}
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Features', path: '/features' },
    { name: 'For Doctors', path: '/for-doctors' },
    { name: 'For Patients', path: '/for-patients' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
            <Heart size={18} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">MedConnect</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              className={`text-[13px] font-semibold transition-colors ${location.pathname === item.path ? 'text-primary-600' : 'text-slate-800 hover:text-primary-600'}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button variant="secondary" className="px-6">Book a Demo</Button>
        </div>

        <button className="lg:hidden p-2 text-slate-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white border-b border-slate-100 p-6 absolute top-20 left-0 right-0 shadow-xl"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                onClick={() => setIsOpen(false)}
                className={`text-sm font-semibold py-2 ${location.pathname === item.path ? 'text-primary-600' : 'text-slate-900'}`}
              >
                {item.name}
              </Link>
            ))}
            <Button variant="secondary" className="w-full">Book a Demo</Button>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-0 overflow-hidden hero-gradient">
      <div className="absolute bottom-[-15%] left-1/2 -translate-x-1/2 text-watermark select-none hidden lg:block opacity-40">
        MedConnect
      </div>
      
      <div className="max-w-7xl mx-auto px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-20 pb-20 lg:pr-10"
          >
            <h1 className="text-7xl md:text-[5.8rem] font-black leading-[0.9] text-slate-900 mb-8 tracking-tighter">
              Healthcare.<br />
              Anywhere.<br />
              Anytime.
            </h1>
            <p className="text-[17px] text-slate-700 mb-10 max-w-sm leading-snug font-medium">
              Connect with certified doctors through secure video consultations, manage your health records, and receive prescriptions—all from the comfort of your home.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="secondary" className="px-10 py-4 text-[15px] !bg-black rounded-full h-14 font-bold">
                Start Consultation
              </Button>
              <Button variant="outline" className="px-10 py-4 text-[15px] !bg-white !border-none !shadow-sm rounded-full h-14 font-bold">
                For Doctors
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="relative lg:h-[700px] flex items-end"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative z-10 w-full flex justify-end items-end h-full">
              <img 
                src="https://images.unsplash.com/photo-1584432810601-6c7f4744d01c?auto=format&fit=crop&q=80&w=1200" 
                alt="Healthcare Professionals" 
                className="w-full h-full object-contain object-bottom scale-110 origin-bottom"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[40%] left-[-5%] bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl flex items-center gap-4 z-30 border border-white/50"
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-slate-100">
                  <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=100&h=100" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-lg font-black text-slate-900 leading-none">500+</p>
                  <p className="text-[11px] text-slate-600 mt-1 font-bold">Verified Doctors</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-[15%] right-0 bg-white/95 backdrop-blur-md p-4 px-6 rounded-2xl shadow-2xl flex items-center gap-4 z-30 border border-white/50"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-primary-600">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-lg font-black text-slate-900 leading-none">10,000+</p>
                  <p className="text-[11px] text-slate-600 mt-1 font-bold">Patients Served</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71f1536783" 
                alt="Doctor at work" 
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <div>
            <SectionHeading 
              label="About MedConnect" 
              title="Your Health, Our Priority — Anywhere, Anytime."
            />
            
            <p className="text-slate-600 mb-10 leading-relaxed text-[15px]">
              At <span className="font-bold text-slate-900">MedConnect</span>, we believe quality healthcare should never be limited by location. Our platform connects patients with certified doctors through secure, seamless video consultations, empowering you to take control of your health from the comfort of your home.
            </p>

            <div className="space-y-6">
              <div className="py-6 border-t border-slate-100 flex flex-col md:flex-row gap-6">
                <span className="font-bold text-slate-900 min-w-[120px] text-sm">Our Mission:</span>
                <p className="text-slate-500 text-sm leading-relaxed">
                  To make healthcare simple, accessible, and patient-centered through innovative telemedicine solutions.
                </p>
              </div>
              <div className="py-6 border-t border-slate-100 flex flex-col md:flex-row gap-6">
                <span className="font-bold text-slate-900 min-w-[120px] text-sm">Our Vision:</span>
                <p className="text-slate-500 text-sm leading-relaxed">
                  A world where everyone can access quality medical care anytime, anywhere, without compromise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: '001', title: 'Book an Appointment', desc: 'Choose your doctor, select a time slot, and confirm instantly.' },
    { num: '002', title: 'Video Consultation', desc: 'Connect securely via high-quality video from any device.' },
    { num: '003', title: 'Get Prescription', desc: 'Receive digital prescriptions and follow-up instructions instantly.' }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <SectionHeading 
            label="How It Works" 
            title="Simple, Fast & Reliable Care"
          />
          <div className="pb-10">
            <Button variant="secondary" className="px-8 py-3 !bg-[#2563EB] hover:!bg-[#1d4ed8] text-white">Start Consultation</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                className="flex gap-12 group"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="text-[14px] font-bold text-slate-400 mt-1">{step.num}</span>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-sm italic">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/50 rounded-full blur-3xl -z-10" />
             <div className="rounded-3xl overflow-hidden shadow-2xl transform rotate-2">
               <img 
                 src="https://images.unsplash.com/photo-1516549655169-df83a0774514" 
                 alt="Telehealth consultation" 
                 className="w-full h-auto object-cover"
                 referrerPolicy="no-referrer"
               />
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Users size={20} />,
      title: 'Human-First Approach',
      desc: 'End-to-end encrypted consultations for privacy and safety.'
    },
    {
      icon: <FileText size={20} />,
      title: 'E-Prescriptions',
      desc: 'Instant digital prescriptions sent to your device.'
    },
    {
      icon: <Calendar size={20} />,
      title: 'Health Records',
      desc: 'Store and access medical history anytime.'
    },
    {
      num: '04',
      icon: <Smartphone size={20} />,
      title: 'Multi-Device Access',
      desc: 'Use on mobile, tablet, or desktop seamlessly.'
    },
    {
      icon: <LayoutDashboard size={20} />,
      title: 'Doctor Dashboard',
      desc: 'Manage appointments, patients, and notes efficiently.'
    },
    {
      icon: <Bell size={20} />,
      title: 'Real-Time Notifications',
      desc: 'Never miss appointments or updates.'
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-10">
        <SectionHeading 
          label="Features" 
          title="Everything You Need in One Platform"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-100">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="p-12 border border-slate-50 transition-all duration-300 group cursor-default"
            >
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center text-white mb-8">
                {feature.icon}
              </div>
              <h3 className="text-[17px] font-bold mb-4 text-slate-800 tracking-tight">{feature.title}</h3>
              <p className="text-slate-500 text-[13px] leading-relaxed italic">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ForPatients = () => {
  return (
    <section id="for-patients" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <SectionHeading 
              label="For Patients" 
              title="Care Designed Around You"
              subtitle="Skip long queues and get expert medical advice from anywhere. Whether it's a routine check-up or urgent consultation, our platform ensures you get timely and professional care."
            />
            
            <div className="flex flex-wrap gap-2 mb-10">
              {['Save time and travel cost', 'Access specialists instantly', 'Easy follow-ups'].map(tag => (
                <div key={tag} className="px-4 py-1.5 bg-white text-slate-500 text-xs font-bold rounded-sm border border-slate-200 uppercase tracking-wide">
                  {tag}
                </div>
              ))}
            </div>

            <Button variant="secondary" className="px-10 py-3 !bg-[#2563EB] hover:!bg-[#1d4ed8] text-white">Find a Doctor</Button>
          </div>

          <motion.div 
            className="order-1 lg:order-2 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="rounded-[40px] overflow-hidden shadow-2xl relative border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1544027993-37dbfe43562a" 
                alt="Patient Care" 
                className="w-full h-[450px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-6 right-6 bg-slate-900/90 backdrop-blur-md text-white p-6 rounded-2xl shadow-2xl flex items-center gap-4 max-w-xs border border-slate-700/50">
              <div className="w-10 h-10 bg-primary-600/30 rounded-lg flex items-center justify-center text-primary-400">
                <Users size={20} />
              </div>
              <div>
                <p className="text-xl font-bold leading-none">10,000+</p>
                <p className="text-[10px] text-slate-400 mt-1.5 font-bold uppercase tracking-wider">Patients Served</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ForDoctors = () => {
  return (
    <section id="for-doctors" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="rounded-[40px] overflow-hidden shadow-2xl relative border-8 border-slate-50">
              <img 
                src="https://images.unsplash.com/photo-1537368910025-700350fe46c7" 
                alt="Doctor practicing" 
                className="w-full h-[450px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl flex items-center gap-4 max-w-xs border border-slate-100">
              <div className="w-10 h-10 bg-blue-100/50 rounded-lg flex items-center justify-center text-primary-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900 leading-none">500+</p>
                <p className="text-[10px] text-slate-500 mt-1.5 font-bold uppercase tracking-wider">Verified Doctors</p>
              </div>
            </div>
          </motion.div>

          <div>
            <SectionHeading 
              label="For Doctors" 
              title="Expand Your Practice Digitally"
              subtitle="Reach more patients, manage your schedule, and deliver care efficiently with our powerful telemedicine tools."
            />
            
            <div className="flex flex-wrap gap-2 mb-10">
              {['Flexible working hours', 'Increase patient reach', 'Simple appointment management'].map(tag => (
                <div key={tag} className="px-4 py-1.5 bg-slate-50 text-slate-500 text-xs font-bold rounded-sm border border-slate-200 uppercase tracking-wide">
                  {tag}
                </div>
              ))}
            </div>

            <Button variant="secondary" className="px-10 py-3 !bg-[#2563EB] hover:!bg-[#1d4ed8] text-white">Join as a Doctor</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { 
      quote: "This platform made it so easy to consult my doctor without leaving home.", 
      author: "Dr. Ahmed R.", 
      role: "MBBS, Orthopedist" 
    },
    { 
      quote: "This platform made it so easy to consult my doctor without leaving home.", 
      author: "Dr. Ahmed R.", 
      role: "MBBS, Orthopedist" 
    },
    { 
      quote: "This platform made it so easy to consult my doctor without leaving home.", 
      author: "Dr. Ahmed R.", 
      role: "MBBS, Orthopedist" 
    }
  ];

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-10">
        <SectionHeading 
          label="Testimonial" 
          title="Trusted by Patients & Doctors"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-sm relative group transition-all duration-300 border border-slate-100"
            >
              <div className="text-slate-300 mb-6 group-hover:text-primary-600 transition-colors">
                <Quote size={32} />
              </div>
              <p className="text-slate-700 text-[15px] leading-relaxed mb-10 font-medium italic">"{t.quote}"</p>
              <div>
                <p className="text-[14px] font-bold text-slate-900">{t.author}</p>
                <p className="text-[12px] text-slate-400 mt-1 font-bold">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-10">
        <div className="bg-white border border-slate-100 p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl font-bold mb-4 tracking-tight">
              Start Your Healthcare Journey Today
            </h2>
            <p className="text-slate-500 text-sm italic">
              Join thousands of patients and doctors using our platform for smarter healthcare.
            </p>
          </motion.div>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" className="px-8 !bg-primary-600">Get Started</Button>
            <Button variant="outline" className="px-8 !text-primary-600">Book a Demo</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20 text-[13px]">
          <div className="col-span-2">
             <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white">
                <Heart size={18} fill="currentColor" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">MedConnect</span>
            </div>
            <p className="text-slate-500 leading-relaxed mb-8 max-w-xs italic">
              Quality healthcare shouldn't be limited by location. We bring the clinic to you.
            </p>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-[11px]">Quick Links</h5>
            <ul className="space-y-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'Features', path: '/features' },
                { name: 'Pricing', path: '/pricing' },
                { name: 'Contact', path: '/contact' }
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-500 hover:text-primary-600 transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-[11px]">For Users</h5>
            <ul className="space-y-4">
              {[
                { name: 'Find a Doctor', path: '/find-doctor' },
                { name: 'Book Appointment', path: '/how-it-works' },
                { name: 'Help Center', path: '/help' }
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-500 hover:text-primary-600 transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-[11px]">For Providers</h5>
            <ul className="space-y-4">
              {[
                { name: 'Join Platform', path: '/for-doctors' },
                { name: 'Dashboard', path: '/dashboard' },
                { name: 'Resources', path: '/resources' }
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-500 hover:text-primary-600 transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-[11px]">Contact Info</h5>
            <ul className="space-y-4">
              {['support@medconnect.com', '+1 234 567 890'].map(link => (
                <li key={link} className="text-slate-500">{link}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-400 text-xs italic">
          <p>© 2025 MedConnect. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
               {['Facebook', 'Twitter', 'Linkedin'].map(social => (
                 <a key={social} href="#" className="hover:text-primary-600 uppercase font-bold tracking-widest text-[9px]">{social}</a>
               ))}
            </div>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="hover:text-primary-600">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-primary-600">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const HomePage = () => (
  <>
    <Hero />
    <About />
    <HowItWorks />
    <Features />
    <ForPatients />
    <ForDoctors />
    <Testimonials />
    <CTA />
  </>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen selection:bg-primary-100 selection:text-primary-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/for-doctors" element={<ForDoctorsPage />} />
            <Route path="/for-patients" element={<ForPatientsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/find-doctor" element={<GenericPage title="Find a Doctor" />} />
            <Route path="/help" element={<GenericPage title="Help Center" />} />
            <Route path="/dashboard" element={<GenericPage title="Doctor Dashboard" />} />
            <Route path="/resources" element={<GenericPage title="Resources" />} />
            <Route path="/privacy" element={<GenericPage title="Privacy Policy" />} />
            <Route path="/terms" element={<GenericPage title="Terms of Service" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
