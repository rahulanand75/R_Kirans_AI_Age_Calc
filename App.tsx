
import React, { useState, useMemo, useEffect } from 'react';
import { calculateAgeDetails } from './utils/calculations';
import { getFuturePrediction } from './services/geminiService';
import { UserInput, AgeDetails, PredictionData } from './types';
import { INTEREST_OPTIONS, VIBE_OPTIONS, GENERATIONS } from './constants';

type ActiveTab = 'metrics' | 'analysis' | 'health';

const App: React.FC = () => {
  const [step, setStep] = useState<'input' | 'calculating' | 'result'>('input');
  const [activeTab, setActiveTab] = useState<ActiveTab>('metrics');
  const [userInput, setUserInput] = useState<UserInput>({
    dob: '',
    interests: [],
    vibe: VIBE_OPTIONS[0]
  });
  const [ageDetails, setAgeDetails] = useState<AgeDetails | null>(null);
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [loadingMsg, setLoadingMsg] = useState('Initiating...');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCalculate = async () => {
    if (!userInput.dob) return;
    setStep('calculating');
    const details = calculateAgeDetails(userInput.dob);
    setAgeDetails(details);

    const messages = [
      "Analyzing temporal threads...", 
      "Mapping generational clusters...", 
      "Synchronizing with neural future...", 
      "Finalizing temporal report..."
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      setLoadingMsg(messages[i % messages.length]);
      i++;
    }, 1200);

    try {
      const pred = await getFuturePrediction(userInput, details);
      setPrediction(pred);
      setStep('result');
    } catch (err) {
      console.error(err);
      setStep('input');
      alert("Temporal bridge unstable. Please verify network connectivity.");
    } finally {
      clearInterval(interval);
    }
  };

  const temporalStats = useMemo(() => {
    if (!userInput.dob) return null;
    const birth = new Date(userInput.dob);
    const diff = currentTime.getTime() - birth.getTime();
    
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor(diff / (1000 * 60 * 60)),
      minutes: Math.floor(diff / (1000 * 60)),
      seconds: Math.floor(diff / 1000),
      lifePercent: Math.min(((currentTime.getFullYear() - birth.getFullYear()) / 100) * 100, 100)
    };
  }, [userInput.dob, currentTime]);

  return (
    <div className="min-h-screen flex flex-col items-center selection:bg-indigo-500/10">
      <header className="w-full max-w-7xl px-8 pt-12 flex justify-between items-center animate-fade">
        <div 
          onClick={() => setStep('input')}
          className="cursor-pointer group flex items-center gap-3"
        >
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-lg shadow-indigo-200 group-hover:rotate-12 transition-transform duration-500"></div>
          <span className="text-[12px] font-black uppercase tracking-[0.5em] bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">Zenith.Pro</span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
            Node: GLOBAL-WHITE-PRO
          </div>
        </div>
      </header>

      <main className="w-full max-w-5xl flex-1 flex flex-col items-center justify-center px-6">
        {step === 'input' && (
          <div className="w-full max-w-xl space-y-12 animate-fade py-20">
            <div className="text-center space-y-4">
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 leading-tight">
                Design your <span className="text-gradient-blue italic">future</span>.
              </h1>
              <p className="text-slate-400 text-sm font-medium tracking-[0.2em] uppercase">Temporal Analysis Engine v5.0.1</p>
            </div>

            <div className="glass-panel rounded-[2.5rem] p-10 md:p-14 space-y-14 shadow-2xl shadow-slate-200/50">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] block ml-1">Time of Origin</label>
                <input 
                  type="date" 
                  value={userInput.dob}
                  onChange={(e) => setUserInput({ ...userInput, dob: e.target.value })}
                  className="w-full bg-transparent border-b-2 border-slate-100 py-6 text-4xl md:text-5xl font-light outline-none focus:border-cyan-500 transition-all text-slate-900 placeholder-slate-200"
                />
              </div>

              <div className="space-y-6">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] block ml-1">Knowledge Vectors</label>
                <div className="flex flex-wrap gap-3">
                  {INTEREST_OPTIONS.map(opt => (
                    <button
                      key={opt}
                      onClick={() => {
                        const next = userInput.interests.includes(opt)
                          ? userInput.interests.filter(i => i !== opt)
                          : [...userInput.interests, opt];
                        setUserInput({ ...userInput, interests: next });
                      }}
                      className={`px-5 py-3 rounded-2xl text-[11px] font-bold border transition-all duration-300 ${
                        userInput.interests.includes(opt)
                          ? 'bg-slate-900 text-white border-transparent shadow-xl shadow-slate-300 scale-105'
                          : 'bg-white/40 border-slate-100 text-slate-500 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleCalculate}
                disabled={!userInput.dob}
                className="w-full py-7 rounded-[2rem] bg-slate-900 text-white text-[12px] font-black tracking-[0.6em] uppercase hover:bg-cyan-600 hover:scale-[1.02] active:scale-95 transition-all duration-500 disabled:opacity-10 shadow-2xl"
              >
                Synthesize Analysis
              </button>
            </div>
          </div>
        )}

        {step === 'calculating' && (
          <div className="flex flex-col items-center gap-10 animate-fade">
            <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-2 border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 border-2 border-t-cyan-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-[12px] font-black uppercase tracking-[0.5em] text-cyan-600 animate-pulse">{loadingMsg}</p>
          </div>
        )}

        {step === 'result' && ageDetails && prediction && temporalStats && (
          <div className="w-full space-y-16 py-12 animate-fade">
            <div className="text-center relative py-12">
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none overflow-hidden">
                 <h2 className="text-[25rem] font-black tracking-tighter select-none text-slate-900">{ageDetails.years}</h2>
              </div>
              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/60 border border-white text-cyan-600 text-[10px] font-black uppercase tracking-widest backdrop-blur-md shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                    {ageDetails.generation} Tier
                </div>
                <h2 className="text-[10rem] md:text-[12rem] font-black tracking-tighter text-slate-900 leading-none drop-shadow-sm">
                  {ageDetails.years}
                </h2>
                <p className="text-slate-500 text-sm font-semibold tracking-[0.3em] uppercase italic max-w-2xl mx-auto leading-relaxed">{GENERATIONS[ageDetails.generation].description}</p>
              </div>
            </div>

            <div className="flex justify-center gap-10 border-b border-slate-100 pb-6">
              <TabButton active={activeTab === 'metrics'} onClick={() => setActiveTab('metrics')} label="Temporal" color="blue" />
              <TabButton active={activeTab === 'analysis'} onClick={() => setActiveTab('analysis')} label="Predictive" color="purple" />
              <TabButton active={activeTab === 'health'} onClick={() => setActiveTab('health')} label="Biometric" color="green" />
            </div>

            <div className="min-h-[600px]">
              {activeTab === 'metrics' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade">
                  <MetricCard label="Days In Existence" value={temporalStats.days.toLocaleString()} color="blue" />
                  <MetricCard label="Hours Lapsed" value={temporalStats.hours.toLocaleString()} color="blue" />
                  <MetricCard label="Life Seconds" value={temporalStats.seconds.toLocaleString()} color="blue" ticker />
                  
                  <div className="md:col-span-2 glass-panel p-12 rounded-[2.5rem] shadow-lg shadow-slate-100">
                    <div className="flex justify-between items-end mb-8">
                      <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Timeline Saturation Index</span>
                        <h4 className="text-4xl font-black text-slate-900">{temporalStats.lifePercent.toFixed(6)}%</h4>
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase text-right">
                        Ref: Human Standard 100Y<br/>
                        Current Vector: Optimal
                      </div>
                    </div>
                    <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-1">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 rounded-full transition-all duration-2000 ease-out" 
                        style={{ width: `${temporalStats.lifePercent}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'analysis' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade">
                  <AnalysisBlock title="Phase I" subtitle="Horizon 10Y" content={prediction.shortTerm} color="purple" />
                  <AnalysisBlock title="Phase II" subtitle="Horizon 25Y" content={prediction.midTerm} color="purple" />
                  <AnalysisBlock title="Legacy" subtitle="Horizon 50Y" content={prediction.longTerm} color="purple" />
                  <div className="md:col-span-3 glass-panel p-12 rounded-[2.5rem] bg-gradient-to-br from-white to-purple-50 shadow-lg">
                    <h4 className="text-[12px] font-black uppercase tracking-[0.4em] text-purple-600 mb-8 italic flex items-center gap-2">
                        <span className="w-4 h-[1px] bg-purple-200"></span>
                        Deep Forecast Matrix
                    </h4>
                    <p className="text-xl font-light leading-relaxed text-slate-700 antialiased">
                        {prediction.techInfluence} 
                        <span className="block mt-6 text-slate-500 text-lg border-t border-slate-100 pt-6">{prediction.careerOutlook}</span>
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'health' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade">
                  <HealthCard 
                    label="Cellular Vitality" 
                    value={`${Math.max(12, 100 - ageDetails.years)}.8%`} 
                    desc="Projected metabolic resilience against generational decay." 
                    color="green"
                  />
                  <HealthCard 
                    label="Neural Interface" 
                    value={ageDetails.generation.includes('Gen') ? 'Native' : 'Ready'} 
                    desc="Biological readiness for synthetic cognitive integration." 
                    color="green"
                  />
                  <HealthCard 
                    label="Orbital Alignment" 
                    value={`${(ageDetails.totalDays % 365.25).toFixed(1)}d`} 
                    desc="Annual phase shift relative to birth coordinates." 
                    color="green"
                  />
                  <HealthCard 
                    label="Structural Rewrites" 
                    value={`${Math.floor(ageDetails.years / 7.2)}`} 
                    desc="Full biological matter replacement cycles completed." 
                    color="green"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-center pt-20">
              <button 
                onClick={() => setStep('input')}
                className="group flex flex-col items-center gap-4 text-slate-400 hover:text-slate-900 transition-all text-[11px] font-black uppercase tracking-[0.5em]"
              >
                <span>Recalibrate Temporal State</span>
                <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-slate-900 transition-all">
                    <svg className="w-4 h-4 group-hover:rotate-180 transition-transform duration-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                </div>
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="w-full py-24 flex flex-col items-center gap-6 opacity-40 animate-fade">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-slate-200"></div>
        <span className="text-[10px] font-black uppercase tracking-[1.2em] text-slate-400 text-center">
            Zenith Systems // Hyperlight Series<br/>
            Temporal Intelligence v5.0.1
        </span>
      </footer>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; label: string; color: 'blue' | 'purple' | 'green' }> = ({ active, onClick, label, color }) => {
    const colorClass = color === 'blue' ? 'text-cyan-600' : color === 'purple' ? 'text-purple-600' : 'text-emerald-600';
    return (
        <button
            onClick={onClick}
            className={`relative text-[11px] font-black uppercase tracking-[0.4em] pb-3 transition-all duration-500 ${active ? colorClass : 'text-slate-400 hover:text-slate-600'}`}
        >
            {label}
            {active && (
                <div className={`absolute -bottom-1 left-0 w-full h-0.5 rounded-full ${color === 'blue' ? 'bg-cyan-500 shadow-[0_0_10px_#0ea5e9]' : color === 'purple' ? 'bg-purple-500 shadow-[0_0_10px_#8b5cf6]' : 'bg-emerald-500 shadow-[0_0_10px_#10b981]'}`}></div>
            )}
        </button>
    );
};

const MetricCard: React.FC<{ label: string; value: string; ticker?: boolean; color: string }> = ({ label, value, ticker }) => (
  <div className="glass-panel p-12 rounded-[2.5rem] flex flex-col items-start justify-center group hover:bg-white/80 transition-all duration-700 shadow-sm hover:shadow-xl hover:shadow-slate-200/50">
    <div className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 mb-6 group-hover:text-cyan-600 transition-colors">{label}</div>
    <div className={`text-6xl font-black tracking-tighter text-slate-900 ${ticker ? 'font-mono opacity-80' : ''}`}>
        {value}
    </div>
  </div>
);

const AnalysisBlock: React.FC<{ title: string; subtitle: string; content: string; color: string }> = ({ title, subtitle, content }) => (
  <div className="glass-panel p-12 rounded-[2.5rem] hover:border-purple-200 transition-all duration-700 group shadow-sm">
    <div className="mb-8 space-y-2">
        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-600 group-hover:translate-x-1 transition-transform">{title}</div>
        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{subtitle}</div>
    </div>
    <p className="text-sm font-medium leading-relaxed text-slate-600">{content}</p>
  </div>
);

const HealthCard: React.FC<{ label: string; value: string; desc: string; color: string }> = ({ label, value, desc }) => (
  <div className="glass-panel p-12 rounded-[2.5rem] space-y-8 hover:border-emerald-200 transition-all duration-700 group shadow-sm">
    <div className="flex justify-between items-start">
      <div className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-600 italic group-hover:translate-x-1 transition-transform">{label}</div>
      <div className="text-5xl font-black tracking-tighter text-slate-900">{value}</div>
    </div>
    <p className="text-[13px] text-slate-500 leading-relaxed font-medium">{desc}</p>
  </div>
);

export default App;
