import React, { useState, FormEvent } from 'react';
import { Project, PushNotification } from '../types';
import { 
  Shield, 
  MapPin, 
  Building2, 
  Clock, 
  Smartphone, 
  Lock, 
  CheckCircle2, 
  DollarSign, 
  Image as ImageIcon, 
  MessageSquare, 
  Bell, 
  Star, 
  ChevronRight, 
  Send,
  Zap
} from 'lucide-react';

interface ClientAppProps {
  projects: Project[];
  notifications: PushNotification[];
  selectedProjectId: string;
  onPayMilestone: (projectId: string, milestoneId: string) => void;
  onSendMessage: (projectId: string, sender: 'GC' | 'Client', text: string) => void;
  onAddNotification: (text: string, type: 'info' | 'milestone' | 'payment' | 'alert') => void;
}

type ClientView = 
  | 'otp' 
  | 'dash' 
  | 'project' 
  | 'progress' 
  | 'milestones' 
  | 'gallery' 
  | 'payment' 
  | 'upi' 
  | 'chat' 
  | 'notif' 
  | 'feedback';

export default function ClientApp({ 
  projects, 
  notifications, 
  selectedProjectId, 
  onPayMilestone, 
  onSendMessage,
  onAddNotification
}: ClientAppProps) {
  const [activeView, setActiveView] = useState<ClientView>('otp');
  const [otpSent, setOtpSent] = useState(true);
  const [otpCode, setOtpCode] = useState(['4', '2', '8', '0']);
  const [isVerified, setIsVerified] = useState(false);
  
  // Chat input
  const [typedMessage, setTypedMessage] = useState('');

  // Rating input
  const [userRating, setUserRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  // Selected project data
  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const handleVerifyOtp = () => {
    setIsVerified(true);
    setActiveView('dash');
    onAddNotification('Property owner session logged in via Secure OTP.', 'info');
  };

  const handleSendChat = (e: FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;
    onSendMessage(currentProject.id, 'Client', typedMessage);
    const text = typedMessage;
    setTypedMessage('');

    // Pre-recorded responses to simulate real GC presence
    setTimeout(() => {
      let gcReply = "Received! We will look into this during our 2:00 PM site inspection.";
      if (text.toLowerCase().includes('framing') || text.toLowerCase().includes('pay')) {
        gcReply = "Thanks for the payment release request. We've verified framing check-off is submitted.";
      } else if (text.toLowerCase().includes('inspected') || text.toLowerCase().includes('electrical')) {
        gcReply = "The electrical inspector expects to complete level 1 sign-off by tomorrow.";
      } else if (text.toLowerCase().includes('hello') || text.toLowerCase().includes('hi')) {
        gcReply = "Hello! Site supervisor John speaking. Let me know if you need specific site snapshots.";
      }
      onSendMessage(currentProject.id, 'GC', gcReply);
    }, 1500);
  };

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedbackSent(true);
    onAddNotification(`Developer logged a ${userRating}-star performance rating for ${currentProject.gcPartner}.`, 'info');
    setTimeout(() => {
      setFeedbackSent(false);
      setFeedbackText('');
    }, 4000);
  };

  const clientTriggers = [
    { id: 'otp', label: '1. Dynamic Secure OTP', icon: Lock },
    { id: 'dash', label: '2. Overview Dashboard', icon: Building2 },
    { id: 'project', label: '3. Spatial Info Desk', icon: MapPin },
    { id: 'progress', label: '4. Audit Timeline', icon: Clock },
    { id: 'milestones', label: '5. Milestone Manager', icon: CheckCircle2 },
    { id: 'gallery', label: '6. Verification Media', icon: ImageIcon },
    { id: 'payment', label: '7. Escrow Center', icon: DollarSign },
    { id: 'upi', label: '8. One-Tap UPI / Wallet', icon: Zap },
    { id: 'chat', label: '9. Live Builder Chat', icon: MessageSquare },
    { id: 'notif', label: '10. Push Notifications', icon: Bell },
    { id: 'feedback', label: '11. Rating & Feedback', icon: Star },
  ] as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar Controls */}
      <div className="lg:col-span-4 bg-white border border-slate-200 p-5 rounded-2xl space-y-4 shadow-sm">
        <div>
          <span className="text-[9px] font-mono bg-emerald-50 text-emerald-800 border-emerald-200 border px-2 py-0.5 rounded font-bold uppercase tracking-wider">
            Simulator Dashboard
          </span>
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight mt-2">Client Navigation Deck</h3>
          <p className="text-[10px] text-slate-500 mt-1 leading-normal">
            Inspect individual screens of the developer mobile client. In a real project, this app controls capital safekeeping.
          </p>
        </div>

        <div className="space-y-1 flex flex-col">
          {clientTriggers.map((trig) => {
            const Icon = trig.icon;
            const isCurrent = activeView === trig.id;
            return (
              <button
                key={trig.id}
                onClick={() => {
                  if (trig.id !== 'otp' && !isVerified) {
                    setIsVerified(true); // Auto-verify if they jump around just for ease of testing
                  }
                  setActiveView(trig.id);
                }}
                className={`text-left px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-150 flex items-center justify-between group ${
                  isCurrent 
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`w-3.5 h-3.5 ${isCurrent ? 'text-brand-accent' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  {trig.label}
                </span>
                <ChevronRight className={`w-3 h-3 transition-transform ${isCurrent ? 'translate-x-0.5 text-brand-accent' : 'text-slate-300'}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Premium Smartphone Bezel Frame */}
      <div className="lg:col-span-8 flex justify-center">
        <div className="w-[330px] h-[640px] bg-slate-950 rounded-[3.2rem] p-3.5 shadow-2xl shadow-slate-900/40 relative border-4 border-slate-800 flex flex-col overflow-hidden">
          {/* Dynamic Island/Notch Bezel */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-28 bg-slate-950 rounded-b-xl z-50 flex justify-center items-center">
            <div className="w-10 h-1.5 bg-slate-800 rounded-full"></div>
          </div>

          {/* Inner Bezel Content screen */}
          <div className="w-full h-full bg-slate-50 rounded-[2.5rem] overflow-hidden flex flex-col relative pt-4 font-sans">
            
            {/* Simulated Device Header Info */}
            <div className="px-4.5 pt-3 pb-2 bg-white border-b border-slate-200/60 flex justify-between items-center shadow-xs">
              <span className="text-[10px] font-bold text-slate-800 tracking-tight" id="cl-hdr-title">
                {activeView === 'otp' ? 'Identity Verification' : 
                 activeView === 'dash' ? 'Site Overview' : 
                 activeView === 'project' ? 'Spatial Ledger' : 
                 activeView === 'progress' ? 'Field Timeline' : 
                 activeView === 'milestones' ? 'Milestone Safety' : 
                 activeView === 'gallery' ? 'Media Inspector' : 
                 activeView === 'payment' ? 'Escrow Safeguard' : 
                 activeView === 'upi' ? 'Unified Settlement' : 
                 activeView === 'chat' ? 'GC Secure Chat' : 
                 activeView === 'notif' ? 'System Alerts' : 'Feedback Rating'}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-mono text-slate-400 font-semibold uppercase">5G</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-emerald-500/20"></span>
              </div>
            </div>

            {/* Viewport Core App Screens */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4" id="cl-app-viewport">
              
              {/* 1. OTP ACCESS */}
              {activeView === 'otp' && (
                <div className="space-y-5 pt-6">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 bg-slate-100 border border-slate-200 text-slate-800 mx-auto rounded-xl flex items-center justify-center text-xl shadow-xs">
                      🔐
                    </div>
                    <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">Developer Login</h4>
                    <p className="text-[10px] text-slate-500 leading-relaxed max-w-xs mx-auto">
                      A dynamic code has been dispatched to {currentProject.clientPhone} to authorize escrow releases.
                    </p>
                  </div>

                  <div className="flex justify-center gap-2 pt-2">
                    {otpCode.map((val, idx) => (
                      <input 
                        key={idx}
                        type="text" 
                        maxLength={1}
                        value={val}
                        onChange={(e) => {
                          const code = [...otpCode];
                          code[idx] = e.target.value;
                          setOtpCode(code);
                        }}
                        className="w-10 h-12 border border-slate-300 text-center font-mono font-bold text-base bg-white rounded-xl focus:ring-1 focus:ring-brand-accent focus:border-brand-accent outline-none shadow-xs" 
                      />
                    ))}
                  </div>

                  <div className="space-y-2">
                    <button 
                      onClick={handleVerifyOtp}
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl transition shadow-xs cursor-pointer flex items-center justify-center gap-2"
                    >
                      Verify Escrow Identity
                    </button>
                    <button 
                      onClick={() => alert('Code resent: 4280')}
                      className="w-full text-center text-[10px] font-mono text-slate-400 hover:text-slate-600 font-bold"
                    >
                      Resend SMS Code (Simulator fallback: 4280)
                    </button>
                  </div>
                </div>
              )}

              {/* 2. OVERVIEW DASHBOARD */}
              {activeView === 'dash' && (
                <div className="space-y-3.5">
                  <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3 shadow-md relative overflow-hidden">
                    {/* Background faint grid */}
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]"></div>
                    
                    <div className="relative">
                      <p className="text-[8px] font-mono text-brand-accent uppercase tracking-widest font-extrabold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></span>
                        Active Construction Escrow
                      </p>
                      <p className="text-sm font-bold truncate mt-0.5">{currentProject.title}</p>
                    </div>

                    <div className="space-y-1.5 relative">
                      <div className="flex justify-between text-[10px] text-slate-300">
                        <span>Milestone Audit Progress</span>
                        <span className="font-mono font-bold text-brand-accent">{currentProject.completion}%</span>
                      </div>
                      <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-brand-accent h-full rounded-full transition-all duration-350" style={{ width: `${currentProject.completion}%` }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-xs">
                      <p className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">Locked Escrow</p>
                      <p className="text-xs font-mono font-bold text-slate-900 mt-0.5">${currentProject.pendingEscrow.toLocaleString()}</p>
                    </div>
                    <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-xs">
                      <p className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">Cleared/Paid</p>
                      <p className="text-xs font-mono font-bold text-emerald-600 mt-0.5">${currentProject.escrowReleased.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-2.5">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                      <h5 className="text-[10px] font-mono font-bold text-slate-900 uppercase">General Contractor</h5>
                      <span className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold">Vetted</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-800">{currentProject.gcPartner}</p>
                      <p className="text-[10px] text-slate-400">Assigned Geofence: Active (Austin site cluster)</p>
                    </div>
                    <button 
                      onClick={() => setActiveView('chat')}
                      className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-bold rounded-lg transition"
                    >
                      Connect Live Workspace chat
                    </button>
                  </div>
                </div>
              )}

              {/* 3. SPATIAL INFO DESK */}
              {activeView === 'project' && (
                <div className="space-y-3">
                  <div className="bg-white border border-slate-200 p-3.5 rounded-2xl space-y-3 shadow-xs">
                    <h5 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1.5">Spatial Site Dimensions</h5>
                    <div className="space-y-2 text-[10px] text-slate-500 font-mono">
                      <div className="flex justify-between pb-1 border-b border-dashed border-slate-100">
                        <span>Physical Footprint</span>
                        <span className="font-bold text-slate-900">{currentProject.footprint}</span>
                      </div>
                      <div className="flex justify-between pb-1 border-b border-dashed border-slate-100">
                        <span>Project Location</span>
                        <span className="font-bold text-slate-900">{currentProject.location}</span>
                      </div>
                      <div className="flex justify-between pb-1 border-b border-dashed border-slate-100">
                        <span>Registered Owner</span>
                        <span className="font-bold text-slate-900">{currentProject.clientPhone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Geofence Status</span>
                        <span className="font-bold text-emerald-600 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                          {currentProject.geofenceStatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 p-3 rounded-xl text-[10px] text-brand-accent space-y-1">
                    <p className="font-mono font-extrabold uppercase tracking-widest text-[8px] flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></span>
                      Contractor Positioning OK
                    </p>
                    <p className="font-sans text-slate-600 leading-normal">
                      The GPS antenna confirms contractor crews check in only within 200 meters of coordinates. Escrow payout codes are mathematically isolated until site-validation matches.
                    </p>
                  </div>
                </div>
              )}

              {/* 4. AUDIT TIMELINE */}
              {activeView === 'progress' && (
                <div className="space-y-4">
                  <div className="p-1 bg-slate-100 rounded-lg flex justify-between border border-slate-200/40">
                    <button className="w-1/2 text-center py-1 bg-white text-slate-900 rounded-[6px] text-[10px] font-bold shadow-xs">Progress Events</button>
                    <button 
                      onClick={() => setActiveView('gallery')}
                      className="w-1/2 text-center py-1 text-slate-500 text-[10px] font-extrabold hover:text-slate-900"
                    >
                      Gallery
                    </button>
                  </div>

                  <div className="space-y-4 relative pl-3 before:absolute before:left-1 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                    {currentProject.milestones.map((ms, index) => (
                      <div key={ms.id} className="relative space-y-0.5">
                        <div className={`absolute -left-[14px] w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono z-10 ${
                          ms.status === 'Released'
                            ? 'bg-emerald-500 text-white'
                            : ms.status === 'Pending Escrow Release'
                            ? 'bg-brand-accent border-2 border-orange-100 animate-pulse-slow'
                            : 'bg-slate-200 text-slate-500'
                        }`}>
                          {ms.status === 'Released' ? '✓' : index + 1}
                        </div>
                        <div className="text-[10px] pl-2 font-sans">
                          <p className={`font-bold ${ms.status === 'Released' ? 'text-slate-900' : 'text-slate-600'}`}>{ms.title}</p>
                          <div className="flex gap-1.5 items-center font-mono text-[9px] text-slate-400 mt-0.5">
                            <span className="font-bold text-slate-900">${ms.amount.toLocaleString()}</span>
                            <span>•</span>
                            <span className={
                              ms.status === 'Released' ? 'text-emerald-600' : 
                              ms.status === 'Pending Escrow Release' ? 'text-brand-accent font-bold' : 'text-slate-400'
                            }>
                              {ms.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. MILESTONE MANAGER */}
              {activeView === 'milestones' && (
                <div className="space-y-3.5">
                  <div className="space-y-2">
                    <p className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Milestone Safeguards</p>
                    <p className="text-[10px] text-slate-500">Each segment requires builder's sign-off & physical logging evidence before release.</p>
                  </div>

                  <div className="space-y-2.5">
                    {currentProject.milestones.map((ms) => (
                      <div key={ms.id} className="p-3 bg-white border border-slate-200 rounded-xl space-y-3 shadow-xs">
                        <div className="flex justify-between items-start gap-2">
                          <div className="space-y-0.5">
                            <p className="text-[10px] font-bold text-slate-900 leading-tight">{ms.title}</p>
                            <p className="text-[9px] font-mono font-bold text-slate-400">${ms.amount.toLocaleString()}</p>
                          </div>
                          <span className={`text-[8px] px-1.5 py-0.5 rounded font-mono font-extrabold uppercase shrink-0 ${
                            ms.status === 'Released' 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                              : ms.status === 'Pending Escrow Release'
                              ? 'bg-orange-50 text-brand-accent border border-orange-200'
                              : 'bg-slate-100 text-slate-500'
                          }`}>
                            {ms.status === 'Released' ? 'Released' : ms.status === 'Pending Escrow Release' ? 'Reviewing' : 'No Start'}
                          </span>
                        </div>

                        {ms.status === 'Pending Escrow Release' && (
                          <div className="flex gap-2">
                            <button 
                              onClick={() => {
                                onPayMilestone(currentProject.id, ms.id);
                                onAddNotification(`Escrow released for ${ms.title}. Funds dispatched immediately.`, 'payment');
                              }}
                              className="flex-grow py-1.5 bg-brand-accent hover:bg-brand-accent/90 text-[10px] font-bold text-white rounded-lg transition shadow-xs cursor-pointer text-center"
                            >
                              Approve & Payout
                            </button>
                            <button 
                              onClick={() => alert('Dispute flagged. System administrator invited to coordinate review.')}
                              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold rounded-lg transition"
                            >
                              Dispute
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. VERIFICATION MEDIA GALLERY */}
              {activeView === 'gallery' && (
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Evidence Snapshots</p>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Vetted contractor-submitted daily progress photos. Images include cryptographically embedded coordinate metadata.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {currentProject.dailyPhotos.map((url, idx) => (
                      <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                        <div 
                          className="h-24 bg-cover bg-center" 
                          style={{ backgroundImage: `url('${url}')` }}
                        />
                        <span className="absolute bottom-1 right-1 bg-slate-900/85 text-white text-[8px] font-mono px-1.5 py-0.5 rounded font-semibold whitespace-nowrap">
                          Node verified
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. ESCROW SAFEGUARD */}
              {activeView === 'payment' && (
                <div className="space-y-4">
                  <div className="p-4 bg-white border border-slate-200 rounded-2xl text-center space-y-3 shadow-xs">
                    <p className="text-[8px] font-mono text-slate-400 font-bold uppercase tracking-wider">Locked Escrow Pool</p>
                    <p className="text-2xl font-mono font-bold text-slate-900">${currentProject.pendingEscrow.toLocaleString()}</p>
                    
                    <div className="border-t border-slate-100 pt-3 flex justify-around text-[10px] font-mono text-slate-500">
                      <div>
                        <span>Released</span>
                        <p className="font-bold text-slate-900">${currentProject.escrowReleased.toLocaleString()}</p>
                      </div>
                      <div className="border-r border-slate-100"></div>
                      <div>
                        <span>Total Escrow</span>
                        <p className="font-bold text-slate-900">${(currentProject.escrowReleased + currentProject.pendingEscrow).toLocaleString()}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setActiveView('upi')}
                      className="w-full py-2 bg-brand-accent hover:bg-brand-accent/90 text-white text-[11px] font-bold rounded-xl transition cursor-pointer"
                    >
                      Refill Escrow Bank Balance
                    </button>
                  </div>
                </div>
              )}

              {/* 8. ONE-TAP UPI / WALLET */}
              {activeView === 'upi' && (
                <div className="space-y-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="text-center space-y-1 border-b border-slate-100 pb-3">
                    <span className="text-2xl font-bold">💳</span>
                    <p className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Instant UPI Settlement Pool</p>
                    <p className="text-sm font-mono font-bold text-slate-900">Configure Payment Gateway</p>
                  </div>

                  <div className="space-y-2">
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[10px] leading-relaxed">
                      Escrow refills support rapid UPI node integrations (Google Pay, PhonePe, Paytm) for quick builder coordination in Asian-Pacific regions.
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <button 
                        onClick={() => {
                          alert('UPI Refill simulated! $5,000 added to escrow vault.');
                          onAddNotification('Escrow pool topped up with $5,000 via UPI PhonePe core.', 'info');
                          setActiveView('dash');
                        }}
                        className="w-full py-2 bg-slate-900 text-white text-[10px] font-bold rounded-lg hover:bg-slate-800 transition cursor-pointer"
                      >
                        Refill via Google Pay / UPI
                      </button>
                      <button 
                        onClick={() => {
                          alert('ACH Transfer initialized! Processing...');
                          setActiveView('dash');
                        }}
                        className="w-full py-2 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-lg hover:bg-slate-200 transition"
                      >
                        Express Bank Wire Transfer
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 9. SECURE BUILDER CHAT */}
              {activeView === 'chat' && (
                <div className="space-y-3.5 flex flex-col h-[320px] justify-between">
                  <div className="flex-grow overflow-y-auto space-y-2.5 pr-1 max-h-[250px] p-1">
                    {currentProject.messages.length === 0 ? (
                      <div className="text-center py-8 text-[10px] text-slate-400">No communication recorded. Send a message to start.</div>
                    ) : (
                      currentProject.messages.map((m) => {
                        const isGC = m.sender === 'GC';
                        return (
                          <div 
                            key={m.id} 
                            className={`flex flex-col ${isGC ? 'items-start' : 'items-end'}`}
                          >
                            <span className="text-[8px] font-mono text-slate-400 uppercase mb-0.5 font-bold">
                              {isGC ? 'Skyline GC' : 'Developer (You)'} • {m.timestamp}
                            </span>
                            <div className={`p-2.5 rounded-2xl max-w-[85%] text-[10px] leading-relaxed shadow-xs ${
                              isGC 
                                ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-none' 
                                : 'bg-slate-900 text-white rounded-tr-none'
                            }`}>
                              {m.text}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  <form onSubmit={handleSendChat} className="flex gap-1.5 border-t border-slate-200 pt-2 shrink-0">
                    <input 
                      type="text" 
                      value={typedMessage}
                      onChange={(e) => setTypedMessage(e.target.value)}
                      placeholder="Type secure builder request..." 
                      className="flex-grow text-[10px] px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400 transition font-sans"
                    />
                    <button 
                      type="submit"
                      className="p-2 bg-brand-accent text-white rounded-xl hover:bg-brand-accent/90 transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* 10. SYSTEM NOTIFICATIONS */}
              {activeView === 'notif' && (
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-1.5">
                    <span className="text-[10px] font-mono text-slate-450 uppercase font-bold">Push Notification Log</span>
                    <span className="bg-red-50 text-red-500 text-[8px] font-mono px-1 rounded">Live</span>
                  </div>

                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    {notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        className={`p-2.5 rounded-xl border text-[10px] space-y-1 ${
                          notif.type === 'milestone' 
                            ? 'bg-orange-50/50 border-orange-200 text-slate-750' 
                            : notif.type === 'payment'
                            ? 'bg-emerald-50/40 border-emerald-250 text-slate-750' 
                            : 'bg-white border-slate-200 text-slate-650'
                        }`}
                      >
                        <div className="flex justify-between font-mono text-[8px] text-slate-400">
                          <span className="font-bold uppercase tracking-wider">
                            {notif.type === 'milestone' ? '⚡ milestone request' : notif.type === 'payment' ? '✨ escrow cleared' : '⚙️ info log'}
                          </span>
                          <span>{notif.timestamp}</span>
                        </div>
                        <p className="font-sans font-medium">{notif.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 11. FEEDBACK AND RATING */}
              {activeView === 'feedback' && (
                <div className="space-y-4">
                  <div className="text-center space-y-1">
                    <h5 className="text-xs font-bold text-slate-900">Inspect & Rate Builder</h5>
                    <p className="text-[10px] text-slate-500">Provide verified coordinate scores for historical subcontractor ledgers.</p>
                  </div>

                  {feedbackSent ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                      <p className="text-[11px] font-bold text-emerald-900 font-sans">Vetted Rating Recorded</p>
                      <p className="text-[9px] text-emerald-600 font-mono">This score weights their public trust quotient under Admin Console audits.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleFeedbackSubmit} className="space-y-3.5 bg-white p-3 border border-slate-200 rounded-2xl shadow-xs">
                      <div className="flex justify-center gap-1.5 text-slate-300">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setUserRating(star)}
                            className="focus:outline-none focus:ring-0 cursor-pointer"
                          >
                            <Star className={`w-6 h-6 ${star <= userRating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                          </button>
                        ))}
                      </div>

                      <div className="space-y-1">
                        <label className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">Feedback review</label>
                        <textarea 
                          rows={2}
                          value={feedbackText}
                          onChange={(e) => setFeedbackText(e.target.value)}
                          placeholder="Subcontractor demonstrated strong communication..." 
                          className="w-full h-16 p-2 text-[10px] border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400 font-sans"
                        />
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-2 bg-slate-900 text-white text-[11px] font-mono uppercase tracking-wider font-bold rounded-xl hover:bg-slate-800 transition cursor-pointer"
                      >
                        Submit Verified Score
                      </button>
                    </form>
                  )}
                </div>
              )}

            </div>

            {/* Simulated Navigation Footer */}
            <div className="bg-white border-t border-slate-200/80 p-2.5 rounded-b-[2.5rem] flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 px-5 shrink-0">
              <button 
                onClick={() => setActiveView('dash')}
                className={`hover:text-slate-900 transition-all font-bold cursor-pointer ${activeView === 'dash' ? 'text-brand-accent' : ''}`}
              >
                Home
              </button>
              <button 
                onClick={() => setActiveView('project')}
                className={`hover:text-slate-900 transition-all font-bold cursor-pointer ${activeView === 'project' ? 'text-brand-accent' : ''}`}
              >
                Coords
              </button>
              <button 
                onClick={() => setActiveView('milestones')}
                className={`hover:text-slate-900 transition-all font-bold cursor-pointer ${activeView === 'milestones' ? 'text-brand-accent' : ''}`}
              >
                Milestones
              </button>
              <button 
                onClick={() => setActiveView('chat')}
                className={`hover:text-slate-900 transition-all font-bold cursor-pointer ${activeView === 'chat' ? 'text-brand-accent font-semibold' : ''}`}
              >
                Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
