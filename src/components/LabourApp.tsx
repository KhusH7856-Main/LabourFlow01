import { useState } from 'react';
import { Worker } from '../types';
import { 
  Volume2, 
  QrCode, 
  Calendar, 
  Wallet, 
  AlertCircle, 
  ChevronRight, 
  Play, 
  Pause, 
  CheckSquare, 
  ArrowUpRight 
} from 'lucide-react';

interface LabourAppProps {
  workers: Worker[];
  onCheckInWorker: (workerId: string) => void;
  onWorkerCashout: (workerId: string) => void;
  onAddNotification: (text: string, type: 'info' | 'milestone' | 'payment' | 'alert') => void;
  onAddLog: (node: string, msg: string, type: 'info' | 'success' | 'warning' | 'alert') => void;
}

type LabourView = 'qr' | 'attendance' | 'salary' | 'tasks';

export default function LabourApp({
  workers,
  onCheckInWorker,
  onWorkerCashout,
  onAddNotification,
  onAddLog
}: LabourAppProps) {
  const [activeView, setActiveView] = useState<LabourView>('qr');
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hi'>('en');
  const [selectedWorkerId, setSelectedWorkerId] = useState(workers[0]?.id || 'wrk-1');
  
  // Vocal speak state
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [spokenText, setSpokenText] = useState('');

  const currentWorker = workers.find(w => w.id === selectedWorkerId) || workers[0];

  const translations = {
    en: {
      checkInTitle: 'Site Code Check-In',
      checkInHelp: 'Please present your dynamic QR badge to the GC supervisor terminal on site.',
      vocalActive: 'Vocal Reader: Active',
      vocalIntro: 'Press play to hear task details spoken out loud in your selected language.',
      jobsTitle: 'Today\'s Work Assignment',
      attendanceRegister: 'My Worked Days',
      walletTitle: 'My Secure Wallet',
      cashout: 'Transfer Money to Bank',
      statusCheckedIn: 'Checked In Today',
      verifyBtn: 'Verify coordinates & Clock-In',
      daysCount: 'Days Cleared',
      task1: 'Position steel rebars in Zone D pile structures.',
      task2: 'Tighten core anchors under concrete grids 1-4.',
      taskMsg: 'Wear proper helmet and gloves before entering Zone D spatial zones.',
      cashoutNotice: 'Daily earnings are instantly released from BuildFlow construction contracts.'
    },
    hi: {
      checkInTitle: 'साइट कोड चेक-इन',
      checkInHelp: 'कृपया साइट पर मौजूद सुपरवाइजर टर्मिनल को अपना क्यूआर कोड दिखाएं।',
      vocalActive: 'आवाज सहायक: सक्रिय',
      vocalIntro: 'आज के काम की जानकारी को अपनी भाषा में सुनने के लिए प्ले बटन दबाएं।',
      jobsTitle: 'आज का कार्य निर्देश',
      attendanceRegister: 'उपस्थिति विवरण',
      walletTitle: 'मेरा सुरक्षित वॉलेट',
      cashout: 'पैसा बैंक में ट्रांसफर करें',
      statusCheckedIn: 'आज की उपस्थिति दर्ज है',
      verifyBtn: 'स्थान सत्यापित करें और चेक-इन करें',
      daysCount: 'कुल कार्य दिवस',
      task1: 'जोन डी पाइल संरचनाओं में स्टील सुदृढीकरण स्थापित करें।',
      task2: 'कंक्रीट ग्रिड 1-4 के तहत कोर एंकर कसें।',
      taskMsg: 'जोन डी निर्माण क्षेत्रों में प्रवेश करने से पहले हेलमेट और दस्ताने पहनें।',
      cashoutNotice: 'दैनिक कमाई तुरंत बिल्डफ्लो निर्माण अनुबंधों से जारी की जाती है।'
    }
  };

  const t = translations[selectedLanguage];

  const handleSpeakText = (textToSpeak: string) => {
    setIsSpeaking(true);
    setSpokenText(textToSpeak);
    setTimeout(() => {
      setIsSpeaking(false);
    }, 4500);
  };

  const handleSelfVerifyCheckin = () => {
    onCheckInWorker(currentWorker.id);
    onAddNotification(`Crew member ${currentWorker.name} verified coordinates and checked-in.`, 'info');
    onAddLog('COORDINATE_SET_WORKER', `GPS check-in verified. Active labor index assigned.`, 'success');
    
    const greetings = selectedLanguage === 'hi'
      ? `नमस्ते ${currentWorker.name}, आपकी दैनिक हाजिरी सफलतापूर्वक दर्ज कर ली गई है।`
      : `Welcome ${currentWorker.name}. Your daily attendance roster has been logged successfully.`;
    handleSpeakText(greetings);
  };

  const handleWorkerCashoutClick = () => {
    if (currentWorker.unpaid <= 0) {
      alert(selectedLanguage === 'hi' ? 'कोई बकाया राशि नहीं है।' : 'Your pocket wallet is currently empty.');
      return;
    }
    const amt = currentWorker.unpaid;
    onWorkerCashout(currentWorker.id);
    onAddNotification(`Worker ${currentWorker.name} executed an instant wallet transfer of $${amt}.`, 'payment');
    onAddLog('WALLET_WITHDRAWAL_SECURE', `Crew wallet cashout of $${amt} dispatched to UPI bank account.`, 'success');
    
    const payoutMsg = selectedLanguage === 'hi'
      ? `सफलतापूर्वक $${amt} आपके बैंक खाते में भेज दिए गए हैं।`
      : `Success! $${amt} has been instantly transferred to your linked bank account.`;
    handleSpeakText(payoutMsg);
    alert(payoutMsg);
  };

  const labourTriggers = [
    { id: 'qr', label: `1. ${selectedLanguage === 'hi' ? 'चेक-इन क्यूआर' : 'Check-In QR Badge'}`, icon: QrCode },
    { id: 'attendance', label: `2. ${selectedLanguage === 'hi' ? 'हाजिरी रजिस्टर' : 'Attendance Days'}`, icon: Calendar },
    { id: 'salary', label: `3. ${selectedLanguage === 'hi' ? 'मेरा वॉलेट' : 'Instant Cash-out'}`, icon: Wallet },
    { id: 'tasks', label: `4. ${selectedLanguage === 'hi' ? 'दैनिक कार्य' : 'Assigned Daily Jobs'}`, icon: CheckSquare }
  ] as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar Controls */}
      <div className="lg:col-span-4 bg-white border border-slate-200 p-5 rounded-2xl space-y-4 shadow-sm">
        <div>
          <span className="text-[9px] font-mono bg-yellow-50 text-amber-800 border-amber-200 border px-2 py-0.5 rounded font-bold uppercase tracking-wider">
            Accessible Design
          </span>
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight mt-2">Crew Member deck</h3>
          <p className="text-[10px] text-slate-500 mt-1 leading-normal">
            Configure settings for on-site crew members. Layout defaults to a high-readability design with complete voice speech helper logs.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {/* Roster crew swap */}
          <div className="space-y-1">
            <label className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Change Tested Worker</label>
            <select
              value={selectedWorkerId}
              onChange={e => setSelectedWorkerId(e.target.value)}
              className="w-full text-xs font-sans p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
            >
              {workers.map(w => (
                <option key={w.id} value={w.id}>{w.name} ({w.role})</option>
              ))}
            </select>
          </div>

          <div className="space-y-1 flex flex-col">
            <p className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider mb-1">Tested view</p>
            {labourTriggers.map((trig) => {
              const Icon = trig.icon;
              const isCurrent = activeView === trig.id;
              return (
                <button
                  key={trig.id}
                  onClick={() => setActiveView(trig.id)}
                  className={`text-left px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-150 flex items-center justify-between group ${
                    isCurrent 
                      ? 'bg-amber-600 text-white shadow-md' 
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    {trig.label}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible smartphone mockup */}
      <div className="lg:col-span-8 flex justify-center">
        <div className="w-[330px] h-[640px] bg-slate-950 rounded-[3.2rem] p-3.5 shadow-2xl shadow-slate-900/40 relative border-4 border-slate-800 flex flex-col overflow-hidden">
          {/* Top Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-28 bg-slate-950 rounded-b-xl z-50 flex justify-center items-center">
            <div className="w-10 h-1.5 bg-slate-800 rounded-full"></div>
          </div>

          <div className="w-full h-full bg-slate-50 rounded-[2.5rem] overflow-hidden flex flex-col relative pt-4">
            
            {/* Vocal Translation Header - Interactive Language Switcher */}
            <div className="px-4 py-2.5 bg-yellow-500 text-slate-950 flex justify-between items-center text-xs shadow-md border-b border-yellow-400">
              <button 
                onClick={() => handleSpeakText(selectedLanguage === 'hi' ? 'नमस्ते भाई' : `Hello ${currentWorker.name}`)}
                className="font-bold flex items-center gap-1.5 bg-yellow-650 px-2 py-1 rounded-lg text-white hover:bg-yellow-700 text-[10px] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-white" />
                {t.vocalActive}
              </button>
              
              <select 
                value={selectedLanguage}
                onChange={e => setSelectedLanguage(e.target.value as 'en' | 'hi')}
                className="bg-slate-900 text-white text-[10px] font-bold rounded-lg px-2 py-1 border border-slate-700 cursor-pointer"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी (Hindi)</option>
              </select>
            </div>

            {/* Simulated Animated Vocal speech balloon */}
            {isSpeaking && (
              <div className="m-3 p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-2.5 animate-pulse shadow-xs">
                <div className="flex gap-1">
                  <span className="w-1 h-3 bg-brand-accent rounded-full animate-bounce"></span>
                  <span className="w-1 h-5 bg-brand-accent rounded-full animate-bounce delay-100"></span>
                  <span className="w-1 h-2 bg-brand-accent rounded-full animate-bounce delay-200"></span>
                </div>
                <p className="text-[10.5px] text-amber-900 font-bold leading-normal font-sans italic">{spokenText}</p>
              </div>
            )}

            {/* Core Screen Space */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              
              {/* QR CHECK-IN */}
              {activeView === 'qr' && (
                <div className="space-y-4">
                  <div className="bg-white border-2 border-slate-200 rounded-2xl p-4 text-center space-y-4 shadow-xs">
                    <p className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-widest">{t.checkInTitle}</p>
                    
                    {/* Simulated Badge QR */}
                    <div 
                      onClick={handleSelfVerifyCheckin}
                      className="w-32 h-32 bg-slate-50 border-4 border-dashed border-brand-accent mx-auto rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:bg-orange-100/30 transition-all shadow-xs"
                    >
                      <QrCode className="w-14 h-14 text-slate-800" />
                      <span className="text-[8px] font-mono text-slate-400 mt-2 font-bold uppercase">{currentWorker.qrCodeValue}</span>
                    </div>

                    <p className="text-[10px] text-slate-450 leading-relaxed font-sans">{t.checkInHelp}</p>
                  </div>

                  <button 
                    onClick={handleSelfVerifyCheckin}
                    className="w-full py-3 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-800 transition cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>{t.verifyBtn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* ATTENDANCE DAYS */}
              {activeView === 'attendance' && (
                <div className="space-y-3.5">
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 shadow-xs">
                    <h4 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1.5">{t.attendanceRegister}</h4>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-slate-500 font-sans">{t.daysCount}</span>
                      <span className="text-xl font-mono font-bold text-slate-900">{currentWorker.daysWorked} Days</span>
                    </div>

                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-brand-accent h-full rounded-full" style={{ width: `${Math.min(100, (currentWorker.daysWorked / 15) * 100)}%` }}></div>
                    </div>

                    <div className="text-[10px] text-slate-400 text-center leading-normal">
                      Completed hours are automatically cross-checked by geofencing. High metrics ensure no payment delays are logged.
                    </div>
                  </div>

                  {currentWorker.lastCheckedIn && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-[10px] font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      {t.statusCheckedIn}: {currentWorker.lastCheckedIn} yesterday
                    </div>
                  )}
                </div>
              )}

              {/* WALLET / CASH OUT */}
              {activeView === 'salary' && (
                <div className="space-y-3.5">
                  <div className="bg-white border-2 border-slate-200 p-4 rounded-2xl text-center space-y-3 shadow-xs">
                    <p className="text-[9px] font-mono text-slate-400 uppercase font-extrabold tracking-widest">{t.walletTitle}</p>
                    <p className="text-3xl font-mono font-bold text-slate-900">${currentWorker.unpaid.toLocaleString()}</p>
                    
                    <div className="text-[10px] text-slate-550 pt-2 border-t border-slate-100 italic leading-relaxed">
                      {t.cashoutNotice}
                    </div>
                  </div>

                  <button 
                    onClick={handleWorkerCashoutClick}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer shadow-xs"
                  >
                    {t.cashout}
                  </button>
                </div>
              )}

              {/* DAILY TASK CARDS */}
              {activeView === 'tasks' && (
                <div className="space-y-3.5">
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3.5 shadow-xs">
                    <div className="flex justify-between items-center border-b border-slate-150 pb-2">
                      <h4 className="text-xs font-bold text-slate-900 font-sans">{t.jobsTitle}</h4>
                      <button 
                        onClick={() => handleSpeakText(`${t.task1} ... and ... ${t.task2} ... Safety instructions: ${t.taskMsg}`)}
                        className="p-1 border border-slate-200 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700"
                        title="Read out tasks"
                      >
                        <Play className="w-3.5 h-3.5 text-slate-800" />
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-md bg-orange-100 text-brand-accent flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">1</span>
                        <p className="text-[11px] text-slate-700 font-medium leading-relaxed">{t.task1}</p>
                      </div>
                      <div className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-md bg-orange-100 text-brand-accent flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">2</span>
                        <p className="text-[11px] text-slate-700 font-medium leading-relaxed">{t.task2}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex gap-2 items-start text-[10px] text-amber-805">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                    <p className="font-sans leading-relaxed">{t.taskMsg}</p>
                  </div>
                </div>
              )}

            </div>

            {/* Navigation Footer */}
            <div className="bg-slate-900 border-t border-slate-800 p-2.5 rounded-b-[2.5rem] flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 px-5 shrink-0">
              <button onClick={() => setActiveView('qr')} className={`hover:text-yellow-400 ${activeView === 'qr' ? 'text-yellow-400' : ''}`}>Check-In</button>
              <button onClick={() => setActiveView('attendance')} className={`hover:text-yellow-400 ${activeView === 'attendance' ? 'text-yellow-400' : ''}`}>Days</button>
              <button onClick={() => setActiveView('salary')} className={`hover:text-yellow-400 ${activeView === 'salary' ? 'text-yellow-400' : ''}`}>Wallet</button>
              <button onClick={() => setActiveView('tasks')} className={`hover:text-yellow-400 ${activeView === 'tasks' ? 'text-yellow-400' : ''}`}>Jobs</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
