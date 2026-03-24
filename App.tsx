
import React, { useState } from 'react';
import { CATEGORIES, GENERAL_FEATURES, STEPS } from './constants';
import { Category, PricingPlan } from './types';

// Icons using SVG to avoid external dependencies
const CheckIcon = () => (
  <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(CATEGORIES[0]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-yellow-500 selection:text-black">
      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-zinc-950/70 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-yellow-400 flex items-center justify-center rounded-full">
              <span className="text-black font-black text-xl leading-none">C</span>
            </div>
            <span className="text-xl font-bold tracking-tighter">CHANGE YOU</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            <a href="#services" className="hover:text-yellow-400 transition-colors">Services</a>
            <a href="#process" className="hover:text-yellow-400 transition-colors">Process</a>
            <a href="#about" className="hover:text-yellow-400 transition-colors">About</a>
          </div>
          <button className="bg-yellow-400 text-black px-5 py-2 rounded-full font-bold text-sm hover:bg-yellow-300 transition-all">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-semibold mb-6 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
            100% Manual Work • No AI Fluff
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
            Stop Sending <span className="text-zinc-600 line-through decoration-zinc-500 decoration-4">Ignored</span> Requests.
            <br />
            <span className="text-yellow-400 underline underline-offset-8">Position Your Brand.</span>
          </h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-medium">
            Strategic LinkedIn profile revamps for individuals who mean business. 
            No generic templates, just high-impact human writing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#services" className="bg-white text-black px-8 py-4 rounded-xl font-extrabold text-lg hover:bg-zinc-200 transition-all">
              View Plans
            </a>
            <div className="bg-zinc-900 border border-zinc-800 px-8 py-4 rounded-xl font-bold text-lg text-zinc-300">
              Slots: 2 Left This Week
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="border-y border-zinc-900 py-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
           <span className="text-xl font-bold">STUDENTS</span>
           <span className="text-xl font-bold">JOB SEEKERS</span>
           <span className="text-xl font-bold">FREELANCERS</span>
           <span className="text-xl font-bold">AGENCIES</span>
           <span className="text-xl font-bold">FOUNDERS</span>
        </div>
      </div>

      {/* What every plan works on */}
      <section id="about" className="py-24 px-4 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black mb-6 leading-tight">
                Our Standard of <br />
                <span className="text-yellow-500">Manual Craftsmanship</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-8">
                Unlike tools that generate generic "professional" summaries, we dive deep into your unique narrative. 
                Every single plan includes our comprehensive revamp framework.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {GENERAL_FEATURES.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 p-4 rounded-lg">
                    <CheckIcon />
                    <span className="font-semibold text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
               <div className="absolute -top-4 -left-4 w-24 h-24 bg-yellow-500/20 rounded-full blur-3xl"></div>
               <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 p-8">
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-zinc-800">
                    <div className="w-12 h-12 bg-zinc-800 rounded-full"></div>
                    <div>
                      <div className="w-32 h-4 bg-zinc-800 rounded mb-2"></div>
                      <div className="w-48 h-3 bg-zinc-800 rounded opacity-50"></div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-zinc-800 rounded w-full"></div>
                    <div className="h-4 bg-zinc-800 rounded w-5/6"></div>
                    <div className="h-4 bg-zinc-800 rounded w-4/6"></div>
                    <div className="pt-4 flex gap-4">
                      <div className="h-8 w-24 bg-yellow-500/20 rounded-full border border-yellow-500/30"></div>
                      <div className="h-8 w-24 bg-zinc-800 rounded-full"></div>
                    </div>
                  </div>
                  <div className="mt-8 text-center">
                    <span className="text-zinc-500 text-xs italic">"Posting more won't grow your LinkedIn. Clear positioning will."</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services/Pricing */}
      <section id="services" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Choose Your Path</h2>
            <p className="text-zinc-400">Select your current stage to see tailored plans.</p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                  selectedCategory.id === cat.id
                    ? 'bg-yellow-400 text-black shadow-[0_0_20px_rgba(250,204,21,0.3)]'
                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="mb-8 text-center max-w-lg mx-auto">
            <h3 className="text-2xl font-bold text-yellow-500 mb-2">{selectedCategory.title}</h3>
            <p className="text-zinc-500 font-medium">{selectedCategory.description}</p>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {selectedCategory.plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                  plan.priority
                    ? 'bg-zinc-900 border-yellow-500/50 shadow-2xl shadow-yellow-500/5'
                    : 'bg-zinc-900/50 border-zinc-800'
                }`}
              >
                {plan.priority && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-tighter">
                    Priority Handling
                  </span>
                )}
                
                <div className="mb-8">
                  <h4 className="text-2xl font-black mb-1">{plan.name}</h4>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-4xl font-black text-yellow-400">{plan.price}</span>
                    <span className="text-zinc-500 text-sm font-medium">/ flat fee</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400 text-sm mb-6">
                    <ClockIcon />
                    <span>Delivery: {plan.delivery}</span>
                  </div>
                  
                  {plan.bestFor && (
                    <div className="mb-6">
                       <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2">Ideal for</p>
                       <div className="flex flex-wrap gap-2">
                         {plan.bestFor.map((item, idx) => (
                           <span key={idx} className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-xs font-semibold">
                             {item}
                           </span>
                         ))}
                       </div>
                    </div>
                  )}
                </div>

                <div className="flex-grow space-y-4 mb-8">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">You'll Get</p>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckIcon />
                      <span className="text-sm text-zinc-300 leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-4 rounded-xl font-black transition-all ${
                  plan.priority
                    ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                    : 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
                }`}>
                  Select This Plan
                </button>
              </div>
            ))}
          </div>

          {/* Discovery Questions */}
          <div className="mt-16 max-w-3xl mx-auto bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl">
            <h5 className="text-lg font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 text-xs font-black">?</span>
              Questions we'll ask you
            </h5>
            <div className="grid sm:grid-cols-3 gap-6">
              {selectedCategory.plans[0].questions.map((q, i) => (
                <div key={i} className="space-y-2">
                  <span className="text-yellow-500 font-bold text-xs uppercase">Q{i + 1}</span>
                  <p className="text-sm text-zinc-400 leading-relaxed font-medium">{q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 px-4 bg-zinc-900/30 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-4">End-to-End Delivery</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">We follow a rigorous manual process to ensure your brand is represented accurately and powerfully.</p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-zinc-800 -translate-y-1/2 hidden lg:block"></div>
            
            <div className="grid lg:grid-cols-7 gap-8">
              {STEPS.map((step, i) => (
                <div key={i} className="relative z-10 text-center lg:text-left">
                  <div className="w-12 h-12 rounded-full bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center mb-6 mx-auto lg:mx-0 bg-zinc-950 group-hover:border-yellow-400 transition-colors">
                    <span className="font-black text-yellow-500">{i + 1}</span>
                  </div>
                  <h4 className="font-bold mb-2">{step.title}</h4>
                  <p className="text-xs text-zinc-500 font-medium leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
               <h5 className="font-bold mb-4 text-zinc-300">Mode of Delivery</h5>
               <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-zinc-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                    Google Docs (fully editable)
                  </li>
                  <li className="flex items-center gap-3 text-sm text-zinc-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                    WhatsApp / Email support
                  </li>
                  <li className="flex items-center gap-3 text-sm text-zinc-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                    Optional screen-recorded explanation
                  </li>
               </ul>
            </div>
            <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
               <h5 className="font-bold mb-4 text-zinc-300">Our Guarantee</h5>
               <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-zinc-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    No AI writing tools used
                  </li>
                  <li className="flex items-center gap-3 text-sm text-zinc-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    Every profile is manually crafted
                  </li>
                  <li className="flex items-center gap-3 text-sm text-zinc-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    Limited slots to maintain quality
                  </li>
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
            Ready to <span className="text-yellow-400 italic">Change You?</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-xl mx-auto leading-relaxed">
            Invest in a profile that works for you 24/7. High-ticket clients and recruiters are just one click away.
          </p>
          <button className="bg-yellow-400 text-black px-12 py-5 rounded-2xl font-black text-xl hover:bg-yellow-300 hover:scale-105 transition-all shadow-[0_20px_50px_rgba(250,204,21,0.2)]">
            Revamp My Profile Now
          </button>
          <div className="mt-12 flex items-center justify-center gap-8 opacity-60">
             <div className="flex flex-col items-center">
               <span className="text-2xl font-black">100%</span>
               <span className="text-[10px] font-bold uppercase tracking-widest">Manual</span>
             </div>
             <div className="w-px h-8 bg-zinc-800"></div>
             <div className="flex flex-col items-center">
               <span className="text-2xl font-black">500+</span>
               <span className="text-[10px] font-bold uppercase tracking-widest">Profiles</span>
             </div>
             <div className="w-px h-8 bg-zinc-800"></div>
             <div className="flex flex-col items-center">
               <span className="text-2xl font-black">0</span>
               <span className="text-[10px] font-bold uppercase tracking-widest">AI Used</span>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-800 flex items-center justify-center rounded-full">
              <span className="text-white font-black text-sm">C</span>
            </div>
            <span className="font-black tracking-tight text-zinc-400 text-lg">CHANGE YOU</span>
          </div>
          <div className="text-zinc-600 text-sm font-medium">
            © 2025 Change You. All rights reserved. LinkedIn is a trademark of LinkedIn Corp.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><UserIcon /></a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><ClockIcon /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
