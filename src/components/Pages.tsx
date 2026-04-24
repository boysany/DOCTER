import React from 'react';
import { motion } from 'motion/react';

const PageWrapper = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="pt-32 pb-24 px-10 max-w-7xl mx-auto min-h-[60vh]"
  >
    <div className="flex items-center gap-2 mb-6">
      <div className="w-4 h-4 bg-primary-600 rounded-sm" />
      <span className="text-primary-600 font-bold tracking-wider text-xs uppercase px-1">Page</span>
    </div>
    <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-12 tracking-tighter">{title}</h1>
    <div className="text-slate-600 text-lg leading-relaxed">
      {children}
    </div>
  </motion.div>
);

export const HowItWorksPage = () => (
  <PageWrapper title="How It Works">
    <p className="mb-6">At MedConnect, we've simplified the medical consultation process into three easy steps. Our goal is to make healthcare accessible to everyone, everywhere.</p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
      {[
        { step: '01', title: 'Find a specialist', desc: 'Browse through our extensive network of verified healthcare professionals across various specialties.' },
        { step: '02', title: 'Schedule a visit', desc: 'Pick a time that fits your schedule and book your secure video consultation instantly.' },
        { step: '03', title: 'Start consultation', desc: 'Connect with your doctor via high-quality video call and get personalized care from home.' }
      ].map(s => (
        <div key={s.step} className="p-8 border border-slate-100 rounded-2xl bg-white shadow-sm">
          <span className="text-4xl font-black text-slate-100 block mb-4">{s.step}</span>
          <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
          <p className="text-slate-500 text-sm">{s.desc}</p>
        </div>
      ))}
    </div>
  </PageWrapper>
);

export const FeaturesPage = () => (
  <PageWrapper title="Platform Features">
    <p className="mb-6">Discover the powerful tools and features that make MedConnect the leading telemedicine platform for both patients and providers.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
      {[
        'Secure Video consultations',
        'Intuitive Doctor Dashboard',
        'Instant E-Prescriptions',
        'Secure Medical History Storage',
        'Real-time Notifications',
        'Cross-device Compatibility'
      ].map(f => (
        <div key={f} className="flex items-center gap-4 p-6 border border-slate-100 rounded-xl">
           <div className="w-2 h-2 bg-primary-600 rounded-full" />
           <span className="font-bold text-slate-800">{f}</span>
        </div>
      ))}
    </div>
  </PageWrapper>
);

export const ForDoctorsPage = () => (
  <PageWrapper title="For Healthcare Providers">
     <p className="mb-8">Join a global network of medical professionals delivering care through digital innovation. Our platform provides all the tools you need to manage your digital practice.</p>
     <div className="bg-slate-900 text-white p-12 rounded-[40px] mb-12">
        <h2 className="text-3xl font-bold mb-6">Why join MedConnect?</h2>
        <ul className="space-y-4 text-slate-400">
           <li>• Reach patients beyond your local vicinity</li>
           <li>• Flexible schedule management</li>
           <li>• Streamlined billing and administration</li>
           <li>• Secure, HIPAA-compliant platform</li>
        </ul>
     </div>
  </PageWrapper>
);

export const ForPatientsPage = () => (
  <PageWrapper title="For Patients">
     <p className="mb-8">Experience healthcare that fits your lifestyle. Get expert advice, prescriptions, and follow-ups without leaving your living room.</p>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" className="rounded-[40px] h-[400px] object-cover" />
        <div className="flex flex-col justify-center">
           <h3 className="text-2xl font-bold text-slate-900 mb-4">Patient Benefits</h3>
           <p className="text-slate-600 mb-6 italic">"MedConnect has completely changed how I manage my family's health. I no longer have to take a half-day off for a 15-minute consultation."</p>
           <button className="bg-primary-600 text-white px-8 py-3 rounded-full font-bold w-fit">Get Started Now</button>
        </div>
     </div>
  </PageWrapper>
);

export const PricingPage = () => (
  <PageWrapper title="Simple, Transparent Pricing">
    <p className="mb-12">Choose the plan that's right for you. No hidden fees, no complicated tiers.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <div className="p-12 border border-slate-100 rounded-[40px] bg-white">
          <h3 className="text-xl font-bold mb-2">Basic</h3>
          <p className="text-4xl font-black mb-6">$0<span className="text-sm font-normal text-slate-400">/month</span></p>
          <ul className="space-y-4 text-slate-600 mb-10">
             <li>• Browse Doctors</li>
             <li>• Schedule Consultations</li>
             <li>• Standard Video Calls</li>
          </ul>
          <button className="w-full py-4 border border-slate-200 rounded-full font-bold">Current Plan</button>
       </div>
       <div className="p-12 border-4 border-primary-600 rounded-[40px] bg-white shadow-2xl">
          <div className="inline-block px-4 py-1 bg-primary-600 text-white text-[10px] font-bold rounded-full mb-4 uppercase tracking-widest">Most Popular</div>
          <h3 className="text-xl font-bold mb-2">Premium</h3>
          <p className="text-4xl font-black mb-6">$19<span className="text-sm font-normal text-slate-400">/month</span></p>
          <ul className="space-y-4 text-slate-600 mb-10">
             <li>• Everything in Basic</li>
             <li>• Priority Booking</li>
             <li>• Unlimited Health Records</li>
             <li>• Personalized Health Tips</li>
          </ul>
          <button className="w-full py-4 bg-primary-600 text-white rounded-full font-bold">Upgrade Now</button>
       </div>
    </div>
  </PageWrapper>
);

export const ContactPage = () => (
  <PageWrapper title="Get in Touch">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
       <div>
          <p className="mb-10">Have questions about our platform or need technical assistance? Our team is here to help you 24/7.</p>
          <div className="space-y-8">
             <div>
                <p className="font-bold text-slate-900 mb-1">Email Us</p>
                <p className="text-primary-600">support@medconnect.com</p>
             </div>
             <div>
                <p className="font-bold text-slate-900 mb-1">Call Us</p>
                <p className="text-slate-600">+1 (234) 567 890</p>
             </div>
             <div>
                <p className="font-bold text-slate-900 mb-1">Our Office</p>
                <p className="text-slate-600">123 Healthcare Way, Digital District, CA 90210</p>
             </div>
          </div>
       </div>
       <div className="bg-slate-50 p-10 rounded-[40px]">
          <form className="space-y-6">
             <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Name</label>
                <input type="text" className="w-full px-6 py-4 rounded-2xl border border-slate-200" placeholder="Your Name" />
             </div>
             <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Email</label>
                <input type="email" className="w-full px-6 py-4 rounded-2xl border border-slate-200" placeholder="your@email.com" />
             </div>
             <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Message</label>
                <textarea className="w-full px-6 py-4 rounded-2xl border border-slate-200 h-32" placeholder="How can we help?"></textarea>
             </div>
             <button className="w-full bg-slate-900 text-white py-4 rounded-full font-bold">Send Message</button>
          </form>
       </div>
    </div>
  </PageWrapper>
);

export const GenericPage = ({ title }: { title: string }) => (
  <PageWrapper title={title}>
    <p>This is a placeholder for the {title} page. We are working hard to bring you detailed information about this topic very soon.</p>
    <div className="mt-12 p-20 bg-slate-50 rounded-[40px] text-center">
       <span className="text-slate-300 font-black text-6xl">UPCOMING</span>
    </div>
  </PageWrapper>
);
