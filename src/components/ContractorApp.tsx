import React, { useState, FormEvent } from 'react';
import { Project, Worker } from '../types';
import { 
  Building2, 
  PlusCircle, 
  Users, 
  Upload, 
  MapPin, 
  CheckSquare, 
  QrCode, 
  Coins, 
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';

interface ContractorAppProps {
  projects: Project[];
  workers: Worker[];
  selectedProjectId: string;
  onAddProject: (p: Omit<Project, 'milestones' | 'dailyPhotos' | 'messages'>, initialMilestoneName: string, initialMilestoneAmount: number) => void;
  onSubmitMilestone: (projectId: string, milestoneId: string) => void;
  onUploadPhoto: (projectId: string, photoUrl: string) => void;
  onApprovePayroll: () => void;
  onAddNotification: (text: string, type: 'info' | 'milestone' | 'payment' | 'alert') => void;
  onAddLog: (node: string, msg: string, type: 'info' | 'success' | 'warning' | 'alert') => void;
}

type ContractorView = 
  | 'dash' 
  | 'create' 
  | 'client' 
  | 'upload' 
  | 'milestones' 
  | 'attendance' 
  | 'salary';

export default function ContractorApp({
  projects,
  workers,
  selectedProjectId,
  onAddProject,
  onSubmitMilestone,
  onUploadPhoto,
  onApprovePayroll,
  onAddNotification,
  onAddLog
}: ContractorAppProps) {
  const [activeView, setActiveView] = useState<ContractorView>('dash');

  // Create project form
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('Austin, TX');
  const [newClientPhone, setNewClientPhone] = useState('+1 (555) 2419');
  const [newFootprint, setNewFootprint] = useState('8,500 sq ft');
  const [initMilestoneTitle, setInitMilestoneTitle] = useState('Engineering Substructure Sign-off');
  const [initMilestoneAmount, setInitMilestoneAmount] = useState(15000);
  const [projectCreatedNotice, setProjectCreatedNotice] = useState(false);

  // Photo presets to simulate upload
  const uploadPresets = [
    { title: 'Level 2 slab completion', url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80' },
    { title: 'Plumbing rough testing', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80' },
    { title: 'Roof panel installation', url: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80' }
  ];
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const [photoUploadedNotice, setPhotoUploadedNotice] = useState(false);

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const handleCreateProjectSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    onAddProject({
      id: `proj-${Date.now()}`,
      title: newTitle,
      location: newLocation,
      gcPartner: 'Skyline Construction Group', // current GC identity
      clientPhone: newClientPhone,
      completion: 10,
      pendingEscrow: initMilestoneAmount,
      escrowReleased: 0,
      geofenceStatus: 'Active',
      footprint: newFootprint
    }, initMilestoneTitle, initMilestoneAmount);

    onAddNotification(`New build project dispatched: ${newTitle}. Locked Initial Escrow: $${initMilestoneAmount.toLocaleString()}`, 'info');
    onAddLog('GC_ROSTER_MANAGER', `Launched new coordinate node for ${newTitle} site.`, 'info');

    setProjectCreatedNotice(true);
    setNewTitle('');
    setTimeout(() => {
      setProjectCreatedNotice(false);
      setActiveView('dash');
    }, 3000);
  };

  const handleProgressUpload = (url: string) => {
    onUploadPhoto(currentProject.id, url);
    onAddNotification(`General Contractor uploaded a new spatial evidence snapshot of ${currentProject.title}`, 'info');
    onAddLog('GPS_CAMERA_NODAL', `Gps-bound image matching center offset 0.04m written.`, 'success');
    setPhotoUploadedNotice(true);
    setTimeout(() => {
      setPhotoUploadedNotice(false);
    }, 3000);
  };

  const contractorTriggers = [
    { id: 'dash', label: '1. Dashboard Overview', icon: Building2 },
    { id: 'create', label: '2. Project Creation Builder', icon: PlusCircle },
    { id: 'client', label: '3. Client Connection Hub', icon: Users },
    { id: 'upload', label: '4. Daily Progress Upload', icon: Upload },
    { id: 'milestones', label: '5. Milestone Submission', icon: CheckSquare },
    { id: 'attendance', label: '6. QR Worker Verification', icon: QrCode },
    { id: 'salary', label: '7. Payroll Settlement Ledger', icon: Coins }
  ] as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar Controls */}
      <div className="lg:col-span-4 bg-white border border-slate-200 p-5 rounded-2xl space-y-4 shadow-sm">
        <div>
          <span className="text-[9px] font-mono bg-orange-50 text-brand-accent border-orange-200 border px-2 py-0.5 rounded font-bold uppercase tracking-wider">
            Crew Lead Console
          </span>
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight mt-2">Contractor Controls</h3>
          <p className="text-[10px] text-slate-500 mt-1 leading-normal">
            Actions performed here instantly sync across developer accounts. Update photo logs, launch plans, or request escrow.
          </p>
        </div>

        <div className="space-y-1 flex flex-col">
          {contractorTriggers.map((trig) => {
            const Icon = trig.icon;
            const isCurrent = activeView === trig.id;
            return (
              <button
                key={trig.id}
                onClick={() => setActiveView(trig.id)}
                className={`text-left px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-150 flex items-center justify-between group ${
                  isCurrent 
                    ? 'bg-slate-900 text-white shadow-md' 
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

      {/* Smartphone Simulator */}
      <div className="lg:col-span-8 flex justify-center">
        <div className="w-[330px] h-[640px] bg-slate-950 rounded-[3.2rem] p-3.5 shadow-2xl shadow-slate-900/40 relative border-4 border-slate-800 flex flex-col overflow-hidden">
          {/* Top Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-28 bg-slate-950 rounded-b-xl z-50 flex justify-center items-center">
            <div className="w-10 h-1.5 bg-slate-800 rounded-full"></div>
          </div>

          <div className="w-full h-full bg-slate-50 rounded-[2.5rem] overflow-hidden flex flex-col relative pt-4">
            {/* Simulated Header */}
            <div className="px-4.5 pt-3 pb-2 bg-white border-b border-slate-200/60 flex justify-between items-center shadow-xs">
              <span className="text-[10px] font-bold text-slate-800 tracking-tight">
                {activeView === 'dash' ? 'Builder Dashboard' : 
                 activeView === 'create' ? 'Project Creation Wizard' : 
                 activeView === 'client' ? 'Client Relations' : 
                 activeView === 'upload' ? 'Telemetry Evidence Upload' : 
                 activeView === 'milestones' ? 'Sign-off Request' : 
                 activeView === 'attendance' ? 'Site QR Scanner' : 'Payroll Supervisor'}
              </span>
              <span className="w-2 h-2 rounded-full bg-brand-accent shadow-orange-500/30"></span>
            </div>

            {/* Core Viewport */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              
              {/* DASHBOARD */}
              {activeView === 'dash' && (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-xs">
                      <p className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">Oversight Sites</p>
                      <p className="text-sm font-bold text-slate-800 mt-1 font-mono">{projects.length} Active</p>
                    </div>
                    <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-xs">
                      <p className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-bold">Crew Strength</p>
                      <p className="text-sm font-bold text-slate-800 mt-1 font-mono">{workers.length} Registered</p>
                    </div>
                  </div>

                  <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-3 shadow-md relative overflow-hidden">
                    <div>
                      <p className="text-[8px] font-mono text-orange-400 uppercase tracking-widest font-bold">Current Focus Contract</p>
                      <h4 className="text-xs font-bold truncate mt-0.5">{currentProject.title}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{currentProject.location}</p>
                    </div>

                    <div className="border-t border-slate-800 pt-3 flex justify-between text-[11px] font-mono">
                      <div>
                        <span className="text-slate-400 text-[8px] uppercase">My Escrow Pool</span>
                        <p className="font-bold text-orange-400">${currentProject.pendingEscrow.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400 text-[8px] uppercase">Directly Released</span>
                        <p className="font-bold text-emerald-500">${currentProject.escrowReleased.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-orange-50 border border-orange-100 rounded-xl flex gap-2.5 items-start text-[10px] text-slate-600">
                    <Info className="w-4.5 h-4.5 text-brand-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-brand-accent">Live Sync Notice</p>
                      <p className="leading-relaxed">Need to request funds? Open the Milestone Submission panel to submit daily finished tasks to the client.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* PROJECT CREATION */}
              {activeView === 'create' && (
                <div className="space-y-3.5">
                  {projectCreatedNotice ? (
                    <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                      <Sparkles className="w-8 h-8 text-emerald-600 mx-auto" />
                      <h5 className="text-xs font-bold text-emerald-950">Coordinates Deployed</h5>
                      <p className="text-[10px] text-emerald-600">
                        GPS node matched. Initial escrow locked. Fully available in the system.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleCreateProjectSubmit} className="space-y-3 font-sans">
                      <div className="space-y-1">
                        <label className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">Build Roster Name</label>
                        <input 
                          type="text" 
                          required
                          value={newTitle}
                          onChange={e => setNewTitle(e.target.value)}
                          placeholder="e.g. Westside Terminal Node" 
                          className="w-full p-2.5 text-[10px] bg-white border border-slate-200 rounded-xl focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">Spatial Location</label>
                          <input 
                            type="text" 
                            value={newLocation}
                            onChange={e => setNewLocation(e.target.value)}
                            className="w-full p-2.5 text-[10px] bg-white border border-slate-200 rounded-xl focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">Dimension Area</label>
                          <input 
                            type="text" 
                            value={newFootprint}
                            onChange={e => setNewFootprint(e.target.value)}
                            className="w-full p-2.5 text-[10px] bg-white border border-slate-200 rounded-xl focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[8px] font-mono text-slate-400 uppercase font-bold tracking-wider">Client SMS Node</label>
                        <input 
                          type="text" 
                          value={newClientPhone}
                          onChange={e => setNewClientPhone(e.target.value)}
                          className="w-full p-2.5 text-[10px] bg-white border border-slate-200 rounded-xl focus:outline-none"
                        />
                      </div>

                      <div className="border-t border-slate-200 pt-2 space-y-2">
                        <p className="text-[8px] font-mono text-slate-400 uppercase font-bold">Escrow Payout #1 Configuration</p>
                        <div className="grid grid-cols-12 gap-2">
                          <input 
                            type="text" 
                            required
                            value={initMilestoneTitle}
                            onChange={e => setInitMilestoneTitle(e.target.value)}
                            placeholder="Milestone title" 
                            className="col-span-8 p-2.5 text-[10px] bg-white border border-slate-200 rounded-xl focus:outline-none"
                          />
                          <input 
                            type="number" 
                            required
                            value={initMilestoneAmount}
                            onChange={e => setInitMilestoneAmount(Number(e.target.value))}
                            className="col-span-4 p-2.5 text-[10px] bg-white border border-slate-200 rounded-xl text-center font-mono focus:outline-none"
                          />
                        </div>
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-2.5 bg-slate-900 border border-slate-900 text-white text-[11px] font-bold rounded-xl hover:bg-slate-800 transition cursor-pointer"
                      >
                        Deploy Build Node
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* CLIENT MANAGEMENT */}
              {activeView === 'client' && (
                <div className="space-y-3.5">
                  <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs">
                    <p className="text-[8px] font-mono text-slate-400 uppercase tracking-widest font-extrabold text-brand-accent">Partner Contact Info</p>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-800">Sarah Bennett / Arthur M.</p>
                      <p className="text-[10px] font-mono text-slate-500">{currentProject.clientPhone}</p>
                    </div>
                    <div className="text-[10px] text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                      This developer holds authorization parameters for releasing locked escrow funds. Prompt updates by using the Chat logs or uploading Daily Progress Photos.
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      alert('Triggered push alert to client: "Please review active milestones."');
                      onAddNotification('General Contractor requested immediate milestone sign-off review.', 'info');
                    }}
                    className="w-full py-2 bg-slate-900 text-white text-[11px] font-bold rounded-xl transition cursor-pointer"
                  >
                    Send Review Reminder Alert
                  </button>
                </div>
              )}

              {/* PROGRESS UPLOAD */}
              {activeView === 'upload' && (
                <div className="space-y-3.5 font-sans">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Evidence Upload Desk</p>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Developers require photogrammetric evidence before escrow triggers. Click a preset below to mock a coordinate-stamped photo upload.
                    </p>
                  </div>

                  {photoUploadedNotice && (
                    <div className="p-2.5 bg-emerald-50 text-emerald-800 border border-emerald-250 rounded-xl text-[10px] font-bold text-center">
                      📸 Geo-Image Synced to Client Console
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-2">
                    {uploadPresets.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleProgressUpload(preset.url)}
                        className="p-2.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl flex items-center justify-between transition text-left cursor-pointer shadow-xs font-sans"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-lg bg-cover bg-center shrink-0 border border-slate-100" style={{ backgroundImage: `url('${preset.url}')` }} />
                          <div>
                            <p className="text-[10px] font-bold text-slate-850 leading-tight">{preset.title}</p>
                            <p className="text-[8px] font-mono text-slate-400">GPS bound offsets</p>
                          </div>
                        </div>
                        <PlusCircle className="w-4 h-4 text-brand-accent" />
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-slate-200 pt-3 space-y-2">
                    <p className="text-[8px] font-mono text-slate-405 uppercase font-bold">Or enter custom image URL</p>
                    <div className="flex gap-1.5">
                      <input 
                        type="text" 
                        value={customPhotoUrl}
                        onChange={e => setCustomPhotoUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/photo..." 
                        className="flex-grow p-2 text-[9px] bg-white border border-slate-200 rounded-xl focus:outline-none"
                      />
                      <button 
                        onClick={() => {
                          if (customPhotoUrl) {
                            handleProgressUpload(customPhotoUrl);
                            setCustomPhotoUrl('');
                          }
                        }}
                        className="px-3 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold rounded-xl transition cursor-pointer"
                      >
                        Upload
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBMIT MILESTONE FOR SIGN-OFF */}
              {activeView === 'milestones' && (
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Sign-off Submissions</p>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Submit completed physical segments for developer appraisal. Fund releases transfer within moments from custom contracts.
                    </p>
                  </div>

                  <div className="space-y-2">
                    {currentProject.milestones.map((ms) => {
                      const isUnstarted = ms.status === 'Not Started';
                      return (
                        <div key={ms.id} className="p-3 bg-white border border-slate-200 rounded-xl flex justify-between items-center shadow-xs">
                          <div className="space-y-0.5">
                            <p className="text-[10px] font-bold text-slate-800 leading-tight">{ms.title}</p>
                            <p className="text-[9px] font-mono text-slate-400">${ms.amount.toLocaleString()} • {ms.status}</p>
                          </div>
                          {isUnstarted ? (
                            <button
                              onClick={() => {
                                onSubmitMilestone(currentProject.id, ms.id);
                                onAddNotification(`Milestone review submitted for: ${ms.title}`, 'milestone');
                                onAddLog('ESCROW_COMPILER', `Compiled transaction code for ${ms.title} verification request.`, 'info');
                              }}
                              className="px-2.5 py-1.5 bg-brand-accent hover:bg-brand-accent/90 text-white text-[9px] font-bold rounded-lg transition shrink-0 cursor-pointer"
                            >
                              Request Pay
                            </button>
                          ) : (
                            <span className="text-[9px] font-bold text-slate-400 font-mono">✓ Synced</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* QR WORKER SCANNER CHECK-IN */}
              {activeView === 'attendance' && (
                <div className="space-y-3.5 text-center">
                  <div className="space-y-1 pl-4 text-left">
                    <p className="text-[10px] font-mono text-slate-400 uppercase font-semibold">QR Attendance Terminal</p>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Scan workforce QR badges upon physical entry. Coordinates checks lock daily shift payouts automatically.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                    <div className="h-32 bg-slate-900 rounded-xl flex flex-col items-center justify-center text-white text-[10px] uppercase tracking-widest font-bold border border-slate-800 relative overflow-hidden">
                      {/* Scanning anim bars */}
                      <div className="absolute top-0 left-0 w-full h-[3px] bg-brand-accent shadow-[0_0_10px_#F97316] animate-bounce duration-1000"></div>
                      <QrCode className="w-10 h-10 text-brand-accent mb-2 animate-pulse" />
                      <span>Scanner Active...</span>
                    </div>

                    <div className="space-y-2 text-left">
                      <p className="text-[9px] font-mono text-slate-400 uppercase font-semibold">Simulator triggers:</p>
                      <div className="flex flex-col gap-1.5">
                        {workers.map(w => (
                          <button
                            key={w.id}
                            onClick={() => {
                              alert(`Scanned badged ID: ${w.qrCodeValue} for ${w.name}. Work hours verified.`);
                              onAddNotification(`Crew member ${w.name} successfully checked into site via QR.`, 'info');
                              onAddLog('GEOFENCE_GPS_BADGE', `Worker ${w.name} verified securely inside coordinates.`, 'success');
                            }}
                            className="text-left p-2 bg-slate-50 hover:bg-slate-100 rounded-lg text-[9px] font-mono font-bold flex justify-between items-center text-slate-700"
                          >
                            <span>Scan {w.name} ({w.role})</span>
                            <span className="text-brand-accent">Scan →</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PAYROLL MANAGER */}
              {activeView === 'salary' && (
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Payroll Supervisor Ledger</p>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Instantly pay on-site craftsmen for checked day rosters. Settlements release from your active builder accounting balance.
                    </p>
                  </div>

                  <div className="space-y-2.5 max-h-[190px] overflow-y-auto pr-1">
                    {workers.map((w) => (
                      <div key={w.id} className="p-3 bg-white border border-slate-200 rounded-xl flex justify-between items-center shadow-xs">
                        <div>
                          <p className="text-[10px] font-bold text-slate-900 leading-tight">{w.name}</p>
                          <p className="text-[8px] font-mono text-slate-400">{w.role} • {w.daysWorked} Days Worked</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-mono font-extrabold text-slate-900">${w.unpaid.toLocaleString()}</p>
                          <p className="text-[8px] font-mono text-emerald-600">Unpaid Rosters</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => {
                      onApprovePayroll();
                      onAddNotification('Crew payroll settled. $805 dispatched directly to workers.', 'payment');
                      onAddLog('PAYROLL_GATEWAY', 'Approved master workforce ledger payouts via bank rails.', 'success');
                      alert('Payroll settled successfully! Unpaid balances cleared to $0.');
                    }}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-xl transition cursor-pointer text-center"
                  >
                    Authorize Daily Crew Payroll
                  </button>
                </div>
              )}

            </div>

            {/* Navigation Footer */}
            <div className="bg-white border-t border-slate-200/80 p-2.5 rounded-b-[2.5rem] flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 px-5 shrink-0">
              <button onClick={() => setActiveView('dash')} className={`hover:text-slate-900 ${activeView === 'dash' ? 'text-brand-accent' : ''}`}>Dashboard</button>
              <button onClick={() => setActiveView('create')} className={`hover:text-slate-900 ${activeView === 'create' ? 'text-brand-accent font-semibold' : ''}`}>New Node</button>
              <button onClick={() => setActiveView('attendance')} className={`hover:text-slate-900 ${activeView === 'attendance' ? 'text-brand-accent' : ''}`}>Scan Badges</button>
              <button onClick={() => setActiveView('salary')} className={`hover:text-slate-900 ${activeView === 'salary' ? 'text-brand-accent' : ''}`}>Payroll</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
