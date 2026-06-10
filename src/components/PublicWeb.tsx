import React, { useState, FormEvent } from 'react';
import { Project } from '../types';
import { 
  Shield, 
  MapPin, 
  Users, 
  CheckCircle2, 
  Star, 
  Building2, 
  ArrowRight, 
  Award, 
  Server,
  Zap,
  PhoneCall
} from 'lucide-react';

interface PublicWebProps {
  projects: Project[];
  onNavigateToSuite: (suite: 'client' | 'contractor' | 'labour' | 'admin') => void;
  onBookDemo: (name: string, email: string, projectType: string) => void;
}

export default function PublicWeb({ projects, onNavigateToSuite, onBookDemo }: PublicWebProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'portfolio' | 'reviews' | 'about' | 'partners' | 'contact'>('home');
  const [contactForm, setContactForm] = useState({ name: '', email: '', company: '', role: 'Developer', scale: '1-10M', message: '' });
  const [demoRequested, setDemoRequested] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email) return;
    onBookDemo(contactForm.name, contactForm.email, contactForm.scale);
    setDemoRequested(true);
    setTimeout(() => {
      setDemoRequested(false);
      setContactForm({ name: '', email: '', company: '', role: 'Developer', scale: '1-10M', message: '' });
    }, 5000);
  };

  const partners = [
    { name: 'SteelMax Foundations', spec: 'Structural Steel Pile Packages', discount: '8% System Rebate', tags: ['ISO 9001', 'Green Certified'] },
    { name: 'CementCo Solutions', spec: 'Eco-Mix Concrete & Foundations', discount: 'Free Geonet Setup', tags: ['High-Performance', 'Low-Carbon'] },
    { name: 'Titan Crane Systems', spec: 'Heavy Equipment & Modular Logistics', discount: 'Preferred Escrow Rate', tags: ['Class-A fleet', 'OSHA compliant'] }
  ];

  return (
    <div id="section-website" className="space-y-12">
      {/* High Fidelity Multi-page Web Navigation Tabbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Public Multipage Portal</span>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Public Corporate Index</h2>
        </div>
        <nav className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200/80">
          {(['home', 'portfolio', 'reviews', 'about', 'partners', 'contact'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('about', 'Company').replace('partners', 'Partner Hub').replace('contact', 'Contact Sales')}
            </button>
          ))}
        </nav>
      </div>

      {/* RENDER ACTIVE TAB */}
      {activeTab === 'home' && (
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 border border-orange-200 rounded-full text-[10px] font-bold text-brand-accent tracking-wide uppercase">
                <Shield className="w-3.5 h-3.5 text-brand-accent" />
                Enterprise-Grade Escrow Protection
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Real-time structural transparency.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-800 to-brand-accent">
                  Less builder friction.
                </span>
              </h1>
              <p className="text-slate-500 leading-relaxed max-w-xl text-sm md:text-base">
                BuildFlow bridges institutional property developers, general contractors, and on-site labor through verified spatial logging and automated secure escrow settlement pipelines.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  onClick={() => setActiveTab('contact')}
                  className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Book Live Simulation Demo
                </button>
                <button 
                  onClick={() => setActiveTab('portfolio')}
                  className="px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  Explore Vetted Portfolio Matrix
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Sandbox quicklinks */}
              <div className="pt-4 border-t border-slate-200/80">
                <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 font-semibold">Jump into Live Interactive Simulators</p>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => onNavigateToSuite('client')}
                    className="px-3 py-1.5 bg-white border border-slate-100 hover:border-slate-300 text-[11px] font-bold text-slate-700 rounded-lg shadow-sm font-sans flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Client App
                  </button>
                  <button 
                    onClick={() => onNavigateToSuite('contractor')}
                    className="px-3 py-1.5 bg-white border border-slate-100 hover:border-slate-300 text-[11px] font-bold text-slate-700 rounded-lg shadow-sm font-sans flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></span>
                    Contractor App
                  </button>
                  <button 
                    onClick={() => onNavigateToSuite('labour')}
                    className="px-3 py-1.5 bg-white border border-slate-100 hover:border-slate-300 text-[11px] font-bold text-slate-700 rounded-lg shadow-sm font-sans flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                    Labor Mobile
                  </button>
                  <button 
                    onClick={() => onNavigateToSuite('admin')}
                    className="px-3 py-1.5 bg-slate-900 border border-slate-900 text-white hover:bg-slate-800 text-[11px] font-bold rounded-lg shadow-sm font-sans flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                    System Console
                  </button>
                </div>
              </div>
            </div>

            {/* Landing Page Featured Mockup card */}
            <div className="lg:col-span-12 xl:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 shadow-xl shadow-slate-900/5 relative space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Active Site Node</span>
                    <h4 className="text-sm font-bold text-slate-900 mt-0.5">The Horizon Villa</h4>
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Live Logs
                  </span>
                </div>

                <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200/60 font-mono text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Milestones Cleared</span>
                    <span className="text-slate-900 font-bold">1 / 4</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Geofence Pulse</span>
                    <span className="text-emerald-600 font-bold">OK (200m radius)</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Total Placed Box</span>
                    <span className="text-slate-900 font-bold">$65,250</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-500">
                    <span>Contract Verification Progress</span>
                    <span className="font-bold text-slate-900">68%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-slate-900 h-full rounded-full transition-all duration-500" style={{ width: '68%' }}></div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-orange-50/50 border border-orange-100 rounded-xl">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-brand-accent">
                      <Zap className="w-4 h-4 font-bold" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-bold">Outstanding</p>
                      <p className="text-xs font-bold text-slate-900">Framing Rough-In</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => onNavigateToSuite('client')}
                    className="px-3 py-1.5 bg-brand-accent hover:bg-brand-accent/90 text-white text-[10px] font-bold rounded-lg transition"
                  >
                    Solve Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Institutional Metrics Count section */}
          <section className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center shadow-xs">
            <div className="space-y-2 md:border-r border-slate-200 last:border-r-0">
              <p className="text-3xl font-mono font-bold text-slate-900 tracking-tight">$1.2B+</p>
              <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold">Escrow Value Oversight</p>
            </div>
            <div className="space-y-2 md:border-r border-slate-200 last:border-r-0 pl-2">
              <p className="text-3xl font-mono font-bold text-slate-900 tracking-tight">45,000+</p>
              <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold">Verified Crew Members</p>
            </div>
            <div className="space-y-2 md:border-r border-slate-200 last:border-r-0 pl-2">
              <p className="text-3xl font-mono font-bold text-slate-900 tracking-tight">94.2%</p>
              <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold">Milestone Accuracy</p>
            </div>
            <div className="space-y-2 pl-2">
              <p className="text-3xl font-mono font-bold text-slate-900 tracking-tight">4.92 / 5.0</p>
              <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold">Institutional Satisfaction</p>
            </div>
          </section>

          {/* Overview of Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Capital Escrow Safekeeping</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Developer funds are locked in secure third-party milestone vaults, only released automatically when physical evidence is geofenced and verified on-site.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Geofenced Spatial Logs</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Crew check-ins are cryptographically bound to coordinates on-site, providing property developers with irrefutable audits of labor count.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Daily Automated Payroll</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                On-site labor crews receive direct unified payouts based on checked hours. Instant cash-out wallet removes multi-week contractor liquidity bottlenecks.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'portfolio' && (
        <div className="space-y-8">
          <div>
            <span className="text-[9px] font-mono text-brand-accent uppercase tracking-widest font-extrabold bg-orange-50 border border-orange-100 px-2 py-0.5 rounded">Completed Audits</span>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mt-2">Vetted Experience Directory</h3>
            <p className="text-xs text-slate-500 max-w-xl">
              Property developers and capital allocators rely on BuildFlow to verify completion metrics on major institutional infrastructure. Each project profile below is backed by 100% verified spatial logs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <div key={proj.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-slate-300 hover:shadow-md transition duration-200 group">
                <div 
                  className="h-44 bg-cover bg-center bg-slate-100 filter group-hover:brightness-95 transition-all" 
                  style={{ backgroundImage: `url('${proj.dailyPhotos[0]}')` }}
                />
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-bold uppercase">{proj.id === 'proj-horizon' ? 'Private Villa' : 'Commercial Core'}</span>
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1 font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      {proj.completion}% Verified
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 group-hover:text-brand-accent transition-colors">{proj.title}</p>
                    <p className="text-xs text-slate-400 flex items-center gap-1 font-mono mt-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {proj.location} • {proj.footprint}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex justify-between text-[11px] text-slate-500 font-mono">
                    <span>Authorized Escrow</span>
                    <span className="font-bold text-slate-900">${(proj.escrowReleased + proj.pendingEscrow).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Extra mock architecture */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-slate-300 hover:shadow-md transition duration-200 group">
              <div 
                className="h-44 bg-cover bg-center bg-slate-100 filter group-hover:brightness-95 transition-all" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80')` }}
              />
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-bold uppercase">Mixed-Use Area</span>
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1 font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    100% Completed
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Aura Eco-Villas Complex</p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 font-mono mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Austin, TX • 12 Premium Units
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>Authorized Escrow</span>
                  <span className="font-bold text-slate-900">$340,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="space-y-8">
          <div>
            <span className="text-[9px] font-mono text-brand-accent uppercase tracking-widest font-extrabold bg-orange-50 border border-orange-100 px-2 py-0.5 rounded">Endorsements</span>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mt-2">Developer Testimonials & Client Reviews</h3>
            <p className="text-xs text-slate-500">Vetted opinions audited directly from completed real estate projects.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm hover:border-slate-300 transition-all">
              <div className="flex gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-xs text-slate-600 italic leading-relaxed">
                "BuildFlow simplified our multi-tiered invoice approvals. Being able to secure contractors, see geotagged photo evidence, and authorize instant UPI-bound payments directly in our Client Portal on the go is a massive logistical leap forward."
              </p>
              <div>
                <p className="text-xs font-bold text-slate-900">— Arthur Montgomery</p>
                <p className="text-[10px] font-mono text-slate-400">Chief Investment Director at Montgomery Properties</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm hover:border-slate-300 transition-all">
              <div className="flex gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-xs text-slate-600 italic leading-relaxed">
                "Communication disputes used to cost us hundreds of planning hours. Now, with BuildFlow geofenced check-ins, our labor on-site attendance reports are 100% indisputable, and subcontractors can claim wallet withdrawals in real-time."
              </p>
              <div>
                <p className="text-xs font-bold text-slate-900">— Helena Lopez</p>
                <p className="text-[10px] font-mono text-slate-400">Director of Operations at Horizon Group, Dallas</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'about' && (
        <div className="max-w-4xl space-y-6">
          <div>
            <span className="text-[9px] font-mono text-brand-accent uppercase tracking-widest font-extrabold bg-orange-50 border border-orange-100 px-2 py-0.5 rounded">Core Vision</span>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mt-2">Platform Mechanics & Security Audits</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed font-sans">
            BuildFlow is a technology infrastructure company designed to align developer capital allocations with physical build schedules. Standard building agreements often rely on manually drafted field reports and arbitrary billing cycles, leading to financing bottlenecks or material delivery delays.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <h4 className="text-xs font-mono font-bold text-slate-900 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-brand-accent" />
                VETTED REPUTATION
              </h4>
              <p className="text-xs text-slate-500">
                General contractors receive an on-chain performance record based on actual completed milestones.
              </p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <h4 className="text-xs font-mono font-bold text-slate-900 flex items-center gap-1.5">
                <Server className="w-4 h-4 text-slate-700" />
                GEOFENCED COORDINATOR
              </h4>
              <p className="text-xs text-slate-500">
                Proprietary spatial coordinates log on-site presence of skilled craftsmen, keeping daily rosters honest and clear.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'partners' && (
        <div className="space-y-8">
          <div>
            <span className="text-[9px] font-mono text-brand-accent uppercase tracking-widest font-extrabold bg-orange-50 border border-orange-100 px-2 py-0.5 rounded">Partner Network</span>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mt-2">Vetted Supply Hub Advertisements</h3>
            <p className="text-xs text-slate-500">
              BuildFlow coordinates with material suppliers to provide integrated material packages straight to your project timeline.
            </p>
          </div>

          <div className="space-y-4">
            {partners.map((partner, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xs hover:border-slate-300 transition-all">
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-[9px] font-mono bg-orange-50 text-brand-accent border border-orange-100 px-2 py-0.5 rounded font-extrabold uppercase tracking-wider">
                      Enterprise Partner
                    </span>
                    {partner.tags.map(t => (
                      <span key={t} className="text-[9px] font-sans bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{partner.name}</h4>
                  <p className="text-xs text-slate-500 leading-normal">{partner.spec}</p>
                </div>
                <div className="text-right w-full md:w-auto flex flex-col sm:flex-row items-center gap-4">
                  <div className="text-left md:text-right">
                    <p className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Builder Incentive</p>
                    <p className="text-sm font-extrabold text-emerald-600 font-mono">{partner.discount}</p>
                  </div>
                  <button 
                    onClick={() => alert(`Partner channel opened for ${partner.name}. Promotional codes applied.`)}
                    className="w-full sm:w-auto px-4.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold rounded-xl transition whitespace-nowrap cursor-pointer"
                  >
                    Claim Code Discount
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'contact' && (
        <div className="max-w-xl mx-auto bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
          <div className="text-center space-y-2">
            <span className="text-3xl">🏗️</span>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Request Platform Onboarding</h3>
            <p className="text-xs text-slate-500">Contact our coordination managers to create client credentials and sync your site nodes.</p>
          </div>

          {demoRequested ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2 text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="text-sm font-bold text-emerald-900">Inquiry Logged Successfully</h4>
              <p className="text-xs text-emerald-600 font-sans">
                A regional logistics supervisor will verify your coordinates and send credentials to <strong>{contactForm.email}</strong> within 12 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={contactForm.name} 
                    onChange={e => setContactForm({...contactForm, name: e.target.value})}
                    placeholder="e.g. Arthur M." 
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:bg-white transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Business Email</label>
                  <input 
                    type="email" 
                    required
                    value={contactForm.email} 
                    onChange={e => setContactForm({...contactForm, email: e.target.value})}
                    placeholder="e.g. arthur@dev.co" 
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:bg-white transition-all font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Company Name</label>
                  <input 
                    type="text" 
                    value={contactForm.company} 
                    onChange={e => setContactForm({...contactForm, company: e.target.value})}
                    placeholder="e.g. Montgomery Group" 
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:bg-white transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Your Industry Role</label>
                  <select 
                    value={contactForm.role} 
                    onChange={e => setContactForm({...contactForm, role: e.target.value})}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:bg-white transition-all font-sans"
                  >
                    <option value="Developer">Property Developer</option>
                    <option value="Contractor">General Contractor</option>
                    <option value="Supplier">Material Alliance</option>
                    <option value="Government">Auditor / Inspector</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Project Portfolio Scale</label>
                <select 
                  value={contactForm.scale} 
                  onChange={e => setContactForm({...contactForm, scale: e.target.value})}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:bg-white transition-all font-sans"
                >
                  <option value="1-10M">$1M to $10M CapEx</option>
                  <option value="10-50M">$10M to $50M CapEx</option>
                  <option value="50M+">$50M+ Institutional</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Specific Site Message</label>
                <textarea 
                  rows={2}
                  value={contactForm.message} 
                  onChange={e => setContactForm({...contactForm, message: e.target.value})}
                  placeholder="Need coordinates mapped..." 
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:bg-white transition-all font-sans"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-slate-900/10 cursor-pointer"
              >
                Submit Secure Onboarding Request
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
