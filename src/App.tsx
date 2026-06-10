import { useState } from 'react';
import { 
  INITIAL_PROJECTS, 
  INITIAL_WORKERS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_LOGS 
} from './initialData';
import { Project, Worker, PushNotification, TelemetryLog } from './types';
import PublicWeb from './components/PublicWeb';
import ClientApp from './components/ClientApp';
import ContractorApp from './components/ContractorApp';
import LabourApp from './components/LabourApp';
import AdminConsole from './components/AdminConsole';
import { 
  ShieldCheck, 
  Radio, 
  Layers, 
  HeartHandshake
} from 'lucide-react';

export default function App() {
  // MASTER STATE FOR THE SIMULATION SUITE
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [workers, setWorkers] = useState<Worker[]>(INITIAL_WORKERS);
  const [notifications, setNotifications] = useState<PushNotification[]>(INITIAL_NOTIFICATIONS);
  const [logs, setLogs] = useState<TelemetryLog[]>(INITIAL_LOGS);
  const [activeSuite, setActiveSuite] = useState<'website' | 'client' | 'contractor' | 'labour' | 'admin'>('website');
  
  // Simulated project focus index for apps
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj-horizon');

  // CORE STATE SETTERS / ACTION MUTATORS
  const handleAddLog = (node: string, message: string, type: 'info' | 'success' | 'warning' | 'alert' = 'info') => {
    const newLog: TelemetryLog = {
      id: `log-${Date.now()}`,
      node,
      message,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      type
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const handleAddNotification = (text: string, type: 'info' | 'milestone' | 'payment' | 'alert' = 'info') => {
    const newNotif: PushNotification = {
      id: `notif-${Date.now()}`,
      type,
      text,
      timestamp: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // 1. Pay/Release Escrow Milestone Payout
  const handlePayMilestone = (projectId: string, milestoneId: string) => {
    setProjects(prevProjects => 
      prevProjects.map(proj => {
        if (proj.id !== projectId) return proj;
        
        // Find milestone and see if it was pending
        let pendingDeduction = 0;
        const updatedMilestones = proj.milestones.map(ms => {
          if (ms.id === milestoneId) {
            if (ms.status === 'Pending Escrow Release') {
              pendingDeduction = ms.amount;
            }
            return { ...ms, status: 'Released' as const };
          }
          return ms;
        });

        const newPending = Math.max(0, proj.pendingEscrow - pendingDeduction);
        const newReleased = proj.escrowReleased + pendingDeduction;

        // Compute new completion rating based on completed/released milestones
        const releasedCount = updatedMilestones.filter(m => m.status === 'Released').length;
        const totalCount = updatedMilestones.length;
        const newComp = Math.round((releasedCount / totalCount) * 100);

        return {
          ...proj,
          milestones: updatedMilestones,
          pendingEscrow: newPending,
          escrowReleased: newReleased,
          completion: newComp
        };
      })
    );

    handleAddLog(
      'ESCROW_SETTLEMENT_CORE', 
      `Disbursed payment matching Milestone #${milestoneId} automatically into general contractor bank account.`, 
      'success'
    );
  };

  // 2. Client / GC chat messaging communication
  const handleSendMessage = (projectId: string, sender: 'GC' | 'Client', text: string) => {
    const timestampStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setProjects(prevProjects => 
      prevProjects.map(proj => {
        if (proj.id !== projectId) return proj;
        return {
          ...proj,
          messages: [
            ...proj.messages,
            {
              id: `msg-${Date.now()}`,
              sender,
              text,
              timestamp: timestampStr
            }
          ]
        };
      })
    );

    handleAddLog(
      sender === 'Client' ? 'OWNER_PORTAL_CLIENT' : 'GC_FIELD_RADIO_Node',
      `Message dispatched from ${sender === 'Client' ? 'Developer' : 'GC'}: "${text.slice(0, 35)}..."`,
      'info'
    );
  };

  // 3. GC uploads Daily Progress Pictures
  const handleUploadPhoto = (projectId: string, photoUrl: string) => {
    setProjects(prevProjects =>
      prevProjects.map(proj => {
        if (proj.id !== projectId) return proj;
        return {
          ...proj,
          dailyPhotos: [photoUrl, ...proj.dailyPhotos]
        };
      })
    );
  };

  // 4. Labours Clock-In and verifies coordinates on site
  const handleCheckInWorker = (workerId: string) => {
    const timestampStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setWorkers(prevWorkers =>
      prevWorkers.map(w => {
        if (w.id !== workerId) return w;
        return {
          ...w,
          daysWorked: w.daysWorked + 1,
          unpaid: w.unpaid + w.salaryRate,
          lastCheckedIn: timestampStr
        };
      })
    );
  };

  // 5. Instantly release money to worker's bank statement from pocket wallet
  const handleWorkerCashout = (workerId: string) => {
    setWorkers(prevWorkers =>
      prevWorkers.map(w => {
        if (w.id !== workerId) return w;
        return {
          ...w,
          paid: w.paid + w.unpaid,
          unpaid: 0
        };
      })
    );
  };

  // 6. GC approves master daily workforce ledger salaries
  const handleApprovePayroll = () => {
    setWorkers(prevWorkers =>
      prevWorkers.map(w => ({
        ...w,
        paid: w.paid + w.unpaid,
        unpaid: 0
      }))
    );
  };

  // 7. General Contractor registers a new construction plan
  const handleAddProject = (
    baseProj: Omit<Project, 'milestones' | 'dailyPhotos' | 'messages'>,
    initialMilestoneName: string,
    initialMilestoneAmount: number
  ) => {
    const newProject: Project = {
      ...baseProj,
      dailyPhotos: [
        'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80'
      ],
      messages: [
        {
          id: 'msg-rec-1',
          sender: 'System',
          text: `Welcome to the secure coordinate space for ${baseProj.title}!`,
          timestamp: 'Just now'
        }
      ],
      milestones: [
        {
          id: `ms-p-1`,
          title: initialMilestoneName,
          amount: initialMilestoneAmount,
          status: 'Pending Escrow Release',
          submitDate: 'Today'
        },
        {
          id: `ms-p-2`,
          title: 'Framing & Spatial Integration Audit',
          amount: Math.round(initialMilestoneAmount * 1.5),
          status: 'Not Started'
        }
      ]
    };

    setProjects(prev => [newProject, ...prev]);
    setSelectedProjectId(newProject.id); // Shift focus to newly deployed node
  };

  // 8. Admin emergency override control panel
  const handleManualLogArbitration = (
    projectId: string, 
    milestoneId: string, 
    action: 'Released' | 'Pending Escrow Release' | 'Locked'
  ) => {
    setProjects(prevProjects =>
      prevProjects.map(proj => {
        if (proj.id !== projectId) return proj;

        let pendingDeduction = 0;
        const updatedMilestones = proj.milestones.map(ms => {
          if (ms.id === milestoneId) {
            if (action === 'Released' && ms.status === 'Pending Escrow Release') {
              pendingDeduction = ms.amount;
            }
            return { 
              ...ms, 
              status: (action === 'Released' ? 'Released' as const : 'Pending Escrow Release' as const)
            };
          }
          return ms;
        });

        const newPending = action === 'Released' 
          ? Math.max(0, proj.pendingEscrow - pendingDeduction) 
          : proj.pendingEscrow;
        
        const newReleased = action === 'Released' 
          ? proj.escrowReleased + pendingDeduction 
          : proj.escrowReleased;

        const releasedCount = updatedMilestones.filter(m => m.status === 'Released').length;
        const totalCount = updatedMilestones.length;
        const newComp = Math.round((releasedCount / totalCount) * 100);

        return {
          ...proj,
          milestones: updatedMilestones,
          pendingEscrow: newPending,
          escrowReleased: newReleased,
          completion: newComp
        };
      })
    );

    handleAddLog(
      'ADMIN_ARBITRATION_OVERRIDE',
      `Arbitrated dispute for Milestone #${milestoneId}. Operational Code executed manually.`,
      action === 'Released' ? 'success' : 'alert'
    );

    handleAddNotification(
      `Admin override execution processed for ${currentProjectFocus.title}.`,
      action === 'Released' ? 'payment' : 'alert'
    );
  };

  const handleClearLogs = () => {
    setLogs([]);
    handleAddLog('SYSTEM_BOOT_LOGS', 'System memory flushed. Monitoring channels reinstated.', 'success');
  };

  const handleBookDemoFromWeb = (name: string, email: string, projectType: string) => {
    handleAddLog(
      'SALES_DASHBOARD_MARKETING', 
      `Registered corporate demo interest for ${name} (${email}). CapEx tier: ${projectType}`, 
      'info'
    );
  };

  const currentProjectFocus = projects.find(p => p.id === selectedProjectId) || projects[0];

  return (
    <div className="bg-slate-50 text-slate-800 font-sans min-h-screen flex flex-col antialiased">
      {/* MASTER SYSTEM HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row justify-between items-center gap-4">
          
          {/* Brand & Breadcrumb log */}
          <div 
            onClick={() => setActiveSuite('website')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105">
              <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5 font-sans">
                BuildFlow
              </h1>
              <p className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-extrabold">
                Enterprise Suite
              </p>
            </div>
          </div>

          {/* Centralized Global Selectors */}
          <div className="flex flex-wrap items-center gap-4.5">
            {/* Global Perspective selector */}
            <nav className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/80">
              <button 
                id="suite-tab-website"
                onClick={() => setActiveSuite('website')}
                className={`suite-btn px-4 py-1.5 rounded-lg text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                  activeSuite === 'website' 
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-205/30' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/40'
                }`}
              >
                Public Web
              </button>
              <button 
                id="suite-tab-client"
                onClick={() => setActiveSuite('client')}
                className={`suite-btn px-4 py-1.5 rounded-lg text-xs font-semibold tracking-tight transition-all cursor-pointer flex items-center gap-1 ${
                  activeSuite === 'client' 
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-205/30' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/40'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Client App
              </button>
              <button 
                id="suite-tab-contractor"
                onClick={() => setActiveSuite('contractor')}
                className={`suite-btn px-4 py-1.5 rounded-lg text-xs font-semibold tracking-tight transition-all cursor-pointer flex items-center gap-1 ${
                  activeSuite === 'contractor' 
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-205/30' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/40'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></span>
                Contractor App
              </button>
              <button 
                id="suite-tab-labour"
                onClick={() => setActiveSuite('labour')}
                className={`suite-btn px-4 py-1.5 rounded-lg text-xs font-semibold tracking-tight transition-all cursor-pointer flex items-center gap-1 ${
                  activeSuite === 'labour' 
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-205/30' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/40'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                Labour App
              </button>
              <button 
                id="suite-tab-admin"
                onClick={() => setActiveSuite('admin')}
                className={`suite-btn px-4 py-1.5 rounded-lg text-xs font-semibold tracking-tight transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeSuite === 'admin' 
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-205/30 font-bold' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/40'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                Admin Console
              </button>
            </nav>

            {/* Active Tested project switcher */}
            {activeSuite !== 'website' && (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Simulation Sandbox Active</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[9.5px] font-mono text-slate-400 uppercase tracking-wider font-extrabold">Active Roster Project:</span>
                  <select 
                    value={selectedProjectId}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className="bg-transparent border-none text-xs font-bold text-slate-900 focus:outline-none cursor-pointer"
                  >
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.title}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* GLOBAL SANDBOX METRIC ALERT STRIP */}
      <section className="bg-slate-900 text-slate-200 border-b border-slate-950 font-mono text-[10px] py-2 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
            <span className="text-slate-400">Integrated Sandbox Mode:</span>
            <span className="text-emerald-400 font-bold">100% Cohesive Live-Simulated Environment</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400 hidden sm:inline">Active Nodes: <strong className="text-white">{projects.length}</strong></span>
            <span className="text-slate-400">Escrow Locked: <strong className="text-brand-accent">${projects.reduce((t, p) => t + p.pendingEscrow, 0).toLocaleString()}</strong></span>
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT CANVAS CONTAINER */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-8">
        
        {activeSuite === 'website' && (
          <div className="space-y-12 animate-fade-in">
            <PublicWeb 
              projects={projects}
              onNavigateToSuite={setActiveSuite}
              onBookDemo={handleBookDemoFromWeb}
            />
          </div>
        )}

        {activeSuite === 'client' && (
          <div className="animate-fade-in">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                Developer & Client Portal Simulation
              </h2>
              <p className="text-xs text-slate-500">
                This client app represents the view seen by developers or financiers. Try checking off milestones to trigger direct automated bank settlements.
              </p>
            </div>
            <ClientApp 
              projects={projects}
              selectedProjectId={selectedProjectId}
              notifications={notifications}
              onPayMilestone={handlePayMilestone}
              onSendMessage={handleSendMessage}
              onAddNotification={handleAddNotification}
            />
          </div>
        )}

        {activeSuite === 'contractor' && (
          <div className="animate-fade-in">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse"></span>
                General Contractor App Simulation
              </h2>
              <p className="text-xs text-slate-500">
                General Contractors use this view on site. Creating a project here immediately deploys a new node visible in all other suites!
              </p>
            </div>
            <ContractorApp 
              projects={projects}
              workers={workers}
              selectedProjectId={selectedProjectId}
              onAddProject={handleAddProject}
              onSubmitMilestone={handlePayMilestone} // submit-to-client triggers review
              onUploadPhoto={handleUploadPhoto}
              onApprovePayroll={handleApprovePayroll}
              onAddNotification={handleAddNotification}
              onAddLog={handleAddLog}
            />
          </div>
        )}

        {activeSuite === 'labour' && (
          <div className="animate-fade-in">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-100 bg-slate-900 px-3 py-1.5 rounded-xl w-fit text-xs flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                On-Site Crew Member Mobile (High Readability Theme)
              </h2>
              <p className="text-xs text-slate-505 mt-2">
                This app is optimized for site workers. Features include instant withdrawal, QR coordinate logs check-ins, and vocal reading helpers.
              </p>
            </div>
            <LabourApp 
              workers={workers}
              onCheckInWorker={handleCheckInWorker}
              onWorkerCashout={handleWorkerCashout}
              onAddNotification={handleAddNotification}
              onAddLog={handleAddLog}
            />
          </div>
        )}

        {activeSuite === 'admin' && (
          <div className="animate-fade-in select-none">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse"></span>
                BuildFlow Enterprise Administrator Workspace
              </h2>
              <p className="text-xs text-slate-500">
                Real-time dashboard for legal compliance and telemetry. Review raw logs, dispute locks, and analyze contractor portfolios.
              </p>
            </div>
            <AdminConsole 
              projects={projects}
              workers={workers}
              logs={logs}
              onManualLogArbitration={handleManualLogArbitration}
              onClearLogs={handleClearLogs}
            />
          </div>
        )}

      </main>

      {/* COMPACT FOOTER OVERVIEW */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="font-extrabold text-slate-900 px-2 py-1 bg-slate-100 rounded-lg">B</span>
            <span>&copy; {new Date().getFullYear()} BuildFlow Technology, Inc. All rights reserved.</span>
          </div>

          <div className="flex gap-4 font-mono font-bold">
            <span className="text-slate-450 hover:text-slate-650 cursor-pointer">Security Certifications</span>
            <span>&bull;</span>
            <span className="text-slate-450 hover:text-slate-650 cursor-pointer">ISO 27001</span>
            <span>&bull;</span>
            <span className="text-slate-450 hover:text-slate-650 cursor-pointer">Multisig Audits</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
