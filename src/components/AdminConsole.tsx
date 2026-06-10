import { useState } from 'react';
import { Project, Worker, TelemetryLog } from '../types';
import { 
  Cpu, 
  Terminal, 
  FolderLock, 
  Users, 
  Activity, 
  CheckCircle2, 
  X, 
  Lock, 
  AlertTriangle, 
  Coins, 
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Building2
} from 'lucide-react';

interface AdminConsoleProps {
  projects: Project[];
  workers: Worker[];
  logs: TelemetryLog[];
  onManualLogArbitration: (projectId: string, milestoneId: string, action: 'Released' | 'Pending Escrow Release' | 'Locked') => void;
  onClearLogs: () => void;
}

export default function AdminConsole({
  projects,
  workers,
  logs,
  onManualLogArbitration,
  onClearLogs
}: AdminConsoleProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'ledger' | 'vetted' | 'terminal'>('overview');
  
  // Total stats computed
  const totalOversight = projects.reduce((total, p) => total + p.escrowReleased + p.pendingEscrow, 0);
  const totalEscrowLocked = projects.reduce((total, p) => total + p.pendingEscrow, 0);
  const totalEscrowReleased = projects.reduce((total, p) => total + p.escrowReleased, 0);

  // Contractor index rating
  const contractors = [
    { name: 'Skyline Construction Group', projectsCount: 12, rating: '4.95', verified: true, state: 'Active' },
    { name: 'Apex Engineering Ltd', projectsCount: 9, rating: '4.88', verified: true, state: 'Active' },
    { name: 'Titan Foundation Co', projectsCount: 15, rating: '4.91', verified: true, state: 'Standby' },
    { name: 'Horizon Builders Group', projectsCount: 6, rating: '4.70', verified: false, state: 'Under Audit' }
  ];

  return (
    <div className="space-y-8">
      {/* Overview stats bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4.5">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl relative overflow-hidden shadow-xs">
          <Activity className="absolute top-4 right-4 w-5 h-5 text-slate-400" />
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Total CapEx Managed</p>
          <p className="text-2xl font-mono font-bold text-slate-900 mt-2">${totalOversight.toLocaleString()}</p>
          <div className="text-[10.5px] text-slate-500 mt-1 flex items-center gap-1 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            100% Verified Under Spatial Audits
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl relative overflow-hidden shadow-xs">
          <Lock className="absolute top-4 right-4 w-5 h-5 text-brand-accent animate-pulse-slow" />
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Total Escrow Locked</p>
          <p className="text-2xl font-mono font-bold text-slate-900 mt-2">${totalEscrowLocked.toLocaleString()}</p>
          <div className="text-[10.5px] text-slate-500 mt-1 flex items-center gap-1 font-sans">
            Pending client validation
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl relative overflow-hidden shadow-xs">
          <Coins className="absolute top-4 right-4 w-5 h-5 text-emerald-500" />
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Total Settled Cleared</p>
          <p className="text-2xl font-mono font-bold text-emerald-600 mt-2">${totalEscrowReleased.toLocaleString()}</p>
          <div className="text-[10.5px] text-slate-500 mt-1 flex items-center gap-1 font-sans">
            Directly transferred to builders
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl relative overflow-hidden shadow-xs">
          <Layers className="absolute top-4 right-4 w-5 h-5 text-purple-400" />
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Hardware Site Nodes</p>
          <p className="text-2xl font-mono font-bold text-slate-900 mt-2">{projects.length} Nodes</p>
          <div className="text-[10.5px] text-slate-500 mt-1 flex items-center gap-1 font-sans">
            Austin & Chicago sectors OK
          </div>
        </div>
      </div>

      {/* Internal Sub Navigation tabs */}
      <div className="border-b border-slate-200 pb-1 flex justify-between items-center flex-wrap gap-3">
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'overview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            Escrow Arbitration & Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('ledger')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'ledger' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            Project Spatial Audits
          </button>
          <button 
            onClick={() => setActiveTab('vetted')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'vetted' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            Contractor Registry
          </button>
          <button 
            onClick={() => setActiveTab('terminal')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'terminal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-slate-400" />
            Live Telemetry Logs
          </button>
        </div>

        <span className="text-[10px] font-mono text-slate-450 uppercase font-semibold">BuildFlow Core Console</span>
      </div>

      {/* OVERVIEW PANEL - DISPUTES & EMERGENCIES */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">Active Escrow Contracts & Disputes</h4>
                <p className="text-xs text-slate-505">Emergency console override allows manual arbitration for locked contractor payments.</p>
              </div>

              <div className="space-y-3">
                {projects.flatMap(p => p.milestones.map(ms => ({ proj: p, ms }))).map(({ proj, ms }, index) => {
                  if (ms.status !== 'Pending Escrow Release') return null;
                  return (
                    <div key={`${proj.id}-${ms.id}`} className="p-4 bg-orange-50/50 border border-orange-200 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono bg-orange-100 text-brand-accent p-1 rounded font-bold uppercase tracking-wider">disputed/review pool</span>
                        <p className="text-xs font-bold text-slate-900">{ms.title}</p>
                        <p className="text-[10px] text-slate-500 font-mono">Project: {proj.title} • Sum: ${ms.amount.toLocaleString()}</p>
                      </div>

                      <div className="flex gap-2 shrink-0">
                        <button 
                          onClick={() => {
                            onManualLogArbitration(proj.id, ms.id, 'Released');
                            alert('Arbitration applied. Escrow released manually.');
                          }}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded-lg transition"
                        >
                          Manual Approve
                        </button>
                        <button 
                          onClick={() => {
                            onManualLogArbitration(proj.id, ms.id, 'Locked');
                            alert('Arbitration applied. Milestone locked.');
                          }}
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded-lg transition"
                        >
                          Freeze Fund
                        </button>
                      </div>
                    </div>
                  );
                }).filter(Boolean).length === 0 && (
                  <div className="text-center py-6 border border-dashed border-slate-200 rounded-xl text-slate-400 text-xs">
                    No active escrow disputes or holding requests are currently flagged as pending.
                  </div>
                )}
              </div>
            </div>

            {/* Quick telemetry alerts graph */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">Active Hardware Sensor Node Maps</h4>
                <p className="text-xs text-slate-500">Telemetry streams tracking raw GPS pings from workforce attendance logs.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">Austin Site Cluster</span>
                    <span className="bg-emerald-100 text-emerald-850 text-[8px] font-mono px-1.5 py-0.5 rounded uppercase font-bold">Online</span>
                  </div>
                  <div className="text-slate-650 text-xs font-mono">
                    <p>Sensor pings: 142/min</p>
                    <p>Packet accuracy: 99.82%</p>
                    <p>Current drift: 0.05 meters</p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">Chicago Site Cluster</span>
                    <span className="bg-emerald-100 text-emerald-850 text-[8px] font-mono px-1.5 py-0.5 rounded uppercase font-bold">Online</span>
                  </div>
                  <div className="text-slate-650 text-xs font-mono">
                    <p>Sensor pings: 85/min</p>
                    <p>Packet accuracy: 98.92%</p>
                    <p>Current drift: 0.12 meters</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick info right column */}
          <div className="lg:col-span-4 bg-white border border-slate-200 p-5 rounded-2xl space-y-4">
            <div>
              <h5 className="text-xs font-bold text-slate-900 border-b border-slate-150 pb-1.5 uppercase font-mono">Node Integration Hub</h5>
              <p className="text-[10.5px] text-slate-500 leading-normal mt-1">
                Property developers can integrate custom GPS antennas onto active site structures. Once badged, workers transmit encrypted coordinate telemetry pings directly to our database logs.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-[11px] flex justify-between items-center font-mono">
                <span>Active API Tokens</span>
                <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-bold">2 Issued</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 text-[11px] flex justify-between items-center font-mono">
                <span>Audit Periodicity</span>
                <span className="font-bold">Real-time</span>
              </div>
              <div className="p-3 bg-amber-50 text-brand-accent rounded-xl border border-orange-100 text-[10px] space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-brand-accent" />
                  Smart Contract active
                </p>
                <p className="text-slate-600 leading-relaxed font-sans">
                  The active contract code isolates Developer assets under secure multisig protections until GC verified images log coordinates coordinate-accurately.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LEDGER - PROJECTS AUDITS LIST */}
      {activeTab === 'ledger' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="p-5 border-b border-slate-150">
            <h4 className="text-sm font-bold text-slate-900">Active Project Audits Checklists</h4>
            <p className="text-xs text-slate-500">Live coordinates trackers mapping completion margins and builder compliance indices.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-mono text-[9px] uppercase tracking-wider border-b border-slate-150">
                <tr>
                  <th className="p-4">Roster Project Name</th>
                  <th className="p-4">General Partner</th>
                  <th className="p-4">Required Coordinates Address</th>
                  <th className="p-4 text-center">Progress Completion</th>
                  <th className="p-4 text-right">Paid Balance</th>
                  <th className="p-4 text-right">Holding Escrow</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {projects.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-slate-900 font-sans">{p.title}</td>
                    <td className="p-4">{p.gcPartner}</td>
                    <td className="p-4 font-mono text-slate-550">{p.location}</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <span className="font-mono font-bold text-slate-800">{p.completion}%</span>
                        <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <span className="bg-brand-accent h-full block" style={{ width: `${p.completion}%` }}></span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-emerald-600">${p.escrowReleased.toLocaleString()}</td>
                    <td className="p-4 text-right font-mono font-bold text-slate-900">${p.pendingEscrow.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VETTED REGISTRY TABLE */}
      {activeTab === 'vetted' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="p-5 border-b border-slate-150">
            <h4 className="text-sm font-bold text-slate-900">Vetted Subcontractor Reputation Ledger</h4>
            <p className="text-xs text-slate-500">Reputation rating computed automatically based on past projects completed, and verified client star rating feedbacks.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-mono text-[9px] uppercase border-b border-slate-150">
                <tr>
                  <th className="p-4">Subcontractor Name</th>
                  <th className="p-4 text-center">Projects Done</th>
                  <th className="p-4 text-center">Reputation star Score</th>
                  <th className="p-4 text-center">Safety Badge</th>
                  <th className="p-4 text-right">Core Node status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {contractors.map((c, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-slate-400" />
                      {c.name}
                    </td>
                    <td className="p-4 text-center font-mono font-bold">{c.projectsCount} Built</td>
                    <td className="p-4 text-center">
                      <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold font-mono">
                        ★ {c.rating}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`text-[9px] px-2 py-0.5 rounded font-bold font-sans ${c.verified ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                        {c.verified ? 'Platinum Vetted' : 'Awaiting Audit'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <span className={`text-[10px] font-bold ${
                        c.state === 'Active' ? 'text-emerald-600' : c.state === 'Standby' ? 'text-blue-500' : 'text-rose-500'
                      }`}>
                        {c.state}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TERMINAL - REALTIME LOGS */}
      {activeTab === 'terminal' && (
        <div className="bg-slate-950 text-slate-200 rounded-2xl overflow-hidden border border-slate-800 font-mono shadow-xl">
          <div className="p-4 bg-slate-900 flex justify-between items-center border-b border-slate-800">
            <span className="text-[10.5px] font-bold flex items-center gap-2 text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
              Secure System Telemetry Node Console
            </span>
            <button 
              onClick={onClearLogs}
              className="text-[10px] uppercase font-bold text-slate-400 hover:text-white bg-slate-800 px-2.5 py-1 rounded transition filter"
            >
              Flush Cache Logs
            </button>
          </div>

          <div className="p-4 space-y-2 text-[11px] leading-relaxed max-h-[300px] overflow-y-auto">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-4 items-start hover:bg-slate-900 p-1 rounded">
                <span className="text-slate-450 shrink-0">[{log.timestamp}]</span>
                <span className="text-brand-accent shrink-0 font-bold">&lt;{log.node}&gt;</span>
                <p className={`${
                  log.type === 'success' ? 'text-emerald-400' : log.type === 'warning' ? 'text-yellow-400' : log.type === 'alert' ? 'text-red-400' : 'text-slate-300'
                }`}>
                  {log.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
