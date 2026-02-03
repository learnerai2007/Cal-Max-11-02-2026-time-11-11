
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Clock, Calendar, Cloud, Zap, Plus, Trash2, RotateCcw, Star, ArrowUpRight, Calculator, Atom, CheckSquare, Play, Pause, Timer as TimerIcon, Rocket, TrendingDown
} from 'lucide-react';
import { CalculatorLogo } from './CalculatorLogo';
import { CalculatorDef, HistoryItem } from '../types';
import { CALCULATORS } from '../services/calculatorEngine';

interface DashboardHomeProps {
  onSelectCalculator: (calc: CalculatorDef) => void;
  favorites?: string[];
  history?: HistoryItem[];
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({ 
  onSelectCalculator,
  favorites = [],
  history = []
}) => {
  const [time, setTime] = useState(new Date());
  const [todos, setTodos] = useState<{id: number, text: string, done: boolean}[]>(
    JSON.parse(localStorage.getItem('omni-todos') || '[]')
  );

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  useEffect(() => { localStorage.setItem('omni-todos', JSON.stringify(todos)); }, [todos]);

  const essentialTools = [
    CALCULATORS.find(c => c.id === 'math-basic'),
    CALCULATORS.find(c => c.id === 'math-scientific')
  ].filter(Boolean) as CalculatorDef[];

  const favoriteTools = useMemo(() => CALCULATORS.filter(c => favorites.includes(c.id)), [favorites]);

  return (
    <div className="max-w-7xl mx-auto p-8 md:p-14 space-y-24 pb-48">
      {/* Hero Section: Volumetric Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        <div className="lg:col-span-5 flex justify-center animate-float">
          <CalculatorLogo className="w-full max-w-sm h-[480px]" />
        </div>
        <div className="lg:col-span-7 space-y-12 text-center lg:text-left">
          <div className="space-y-6">
             <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4">
                <Zap size={12} fill="currentColor" />
                <span>System Version 2.5 Active</span>
             </div>
             <h1 className="fluid-title font-black tracking-tighter uppercase text-slate-900 dark:text-white">
              The <span className="text-indigo-600 dark:text-indigo-400">Compute</span><br />
              Sovereign.
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-2xl font-bold tracking-tight max-w-2xl leading-snug">
              High-fidelity orchestration for tactical thinkers. Solve the complex, automate the mundane, and visualize the future.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
             {essentialTools.map(tool => (
               <button 
                key={tool.id}
                onClick={() => onSelectCalculator(tool)}
                className="depth-card bg-white dark:bg-slate-900 px-10 py-6 flex items-center gap-6 group"
               >
                  <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-white border-4 border-slate-900 dark:border-white group-hover:rotate-6 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    {tool.id === 'math-basic' ? <Calculator size={32} strokeWidth={3} /> : <Atom size={32} strokeWidth={3} />}
                  </div>
                  <div className="text-left">
                     <span className="block text-xs font-black uppercase tracking-[0.2em] opacity-40">Precision Engine</span>
                     <span className="block text-xl font-black tracking-tight">{tool.name}</span>
                  </div>
               </button>
             ))}
             <button 
                onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
                className="depth-card bg-indigo-600 text-white px-10 py-6 flex items-center gap-6 group"
             >
                <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-indigo-600 border-4 border-slate-900 group-hover:scale-110 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                   <Zap size={32} fill="currentColor" strokeWidth={0} />
                </div>
                <div className="text-left">
                   <span className="block text-xs font-black uppercase tracking-[0.2em] text-indigo-300">Neural Link</span>
                   <span className="block text-xl font-black tracking-tight">OmniSearch</span>
                </div>
             </button>
          </div>
        </div>
      </section>

      {/* Grid of Volumetric Modules */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <StatusModule 
          icon={<Clock size={28} />} 
          label="Chrono Sync" 
          value={time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} 
          color="indigo"
        />
        <StatusModule 
          icon={<Rocket size={28} />} 
          label="Burn Rate" 
          value="3.2mo" 
          color="rose"
        />
        <StatusModule 
          icon={<TrendingDown size={28} />} 
          label="Market Alpha" 
          value="+1.8%" 
          color="emerald"
        />
        
        <PomodoroModule />

        {/* Action Modules */}
        <div className="md:col-span-2 depth-card p-12 space-y-10">
          <div className="flex items-center gap-5 text-amber-500">
            <div className="p-3 bg-amber-500/10 rounded-2xl border-2 border-amber-500/20">
              <Star size={32} fill="currentColor" />
            </div>
            <span className="text-lg font-black uppercase tracking-widest text-slate-900 dark:text-white">Active Toolkits</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {favoriteTools.length > 0 ? favoriteTools.slice(0, 4).map(c => (
              <button 
                key={c.id}
                onClick={() => onSelectCalculator(c)}
                className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800 depth-button active:translate-y-1 group"
              >
                <span className="text-sm font-black truncate tracking-tight">{c.name}</span>
                <ArrowUpRight size={20} className="text-indigo-600 dark:text-indigo-400 group-hover:scale-125 transition-transform" />
              </button>
            )) : (
              <div className="col-span-2 py-10 text-center border-4 border-dashed border-slate-200 dark:border-slate-800 rounded-[2rem] text-sm font-black uppercase opacity-40">Star tools to pin them here</div>
            )}
          </div>
        </div>

        <div className="md:col-span-2 depth-card p-12 space-y-10">
          <div className="flex items-center gap-5 text-indigo-500">
            <div className="p-3 bg-indigo-500/10 rounded-2xl border-2 border-indigo-500/20">
              <CheckSquare size={32} />
            </div>
            <span className="text-lg font-black uppercase tracking-widest text-slate-900 dark:text-white">Logic Checklist</span>
          </div>
          <div className="space-y-4 max-h-[180px] overflow-y-auto no-scrollbar">
            {todos.map(todo => (
              <div key={todo.id} className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-800 rounded-3xl border-4 border-slate-900 dark:border-white group">
                <div className="flex items-center gap-5 cursor-pointer" onClick={() => setTodos(todos.map(t => t.id === todo.id ? {...t, done: !t.done} : t))}>
                  <div className={`w-8 h-8 rounded-xl border-4 border-slate-900 transition-colors ${todo.done ? 'bg-indigo-500' : 'bg-white'}`} />
                  <span className={`text-base font-black tracking-tight ${todo.done ? 'line-through opacity-40' : ''}`}>{todo.text}</span>
                </div>
                <button onClick={() => setTodos(todos.filter(t => t.id !== todo.id))} className="text-rose-500 hover:scale-125 transition-transform p-2"><Trash2 size={20} /></button>
              </div>
            ))}
            <button 
              onClick={() => { const text = prompt('Identify next task:'); if(text) setTodos([{id: Date.now(), text, done: false}, ...todos]); }}
              className="w-full p-5 border-4 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl text-xs font-black uppercase hover:border-indigo-600 dark:hover:border-indigo-400 transition-colors"
            >+ Add Logic Entry</button>
          </div>
        </div>
      </section>
    </div>
  );
};

const PomodoroModule = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      const nextMode = !isBreak;
      setIsBreak(nextMode);
      setTimeLeft(nextMode ? 5 * 60 : 25 * 60);
      if (window.navigator?.vibrate) window.navigator.vibrate([200, 100, 200]);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isBreak]);

  const toggle = () => {
    if (window.navigator?.vibrate) window.navigator.vibrate(5);
    setIsActive(!isActive);
  };

  const reset = () => {
    if (window.navigator?.vibrate) window.navigator.vibrate(10);
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(25 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <div className="depth-card p-10 flex flex-col items-center justify-center space-y-6">
      <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center border-4 border-slate-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${isBreak ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30' : 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30'}`}>
        <TimerIcon size={28} className={isActive ? 'animate-pulse' : ''} />
      </div>
      
      <div className="text-center w-full">
        <div className="lcd-viewport rounded-xl py-3 px-4 mb-4 flex items-center justify-center">
           <span className="text-4xl font-black mono tracking-tighter leading-none">{timeString}</span>
        </div>
        
        <div className="flex gap-2">
           <button 
            onClick={toggle}
            className={`flex-1 p-3 rounded-xl border-4 border-slate-900 dark:border-white transition-all active:translate-y-1 active:shadow-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${isActive ? 'bg-amber-400 text-slate-900' : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white'}`}
           >
              {isActive ? <Pause size={16} className="mx-auto" /> : <Play size={16} className="mx-auto" />}
           </button>
           <button 
            onClick={reset}
            className="flex-1 p-3 rounded-xl bg-white dark:bg-slate-800 border-4 border-slate-900 dark:border-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none text-slate-900 dark:text-white"
           >
              <RotateCcw size={16} className="mx-auto" />
           </button>
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mt-4 block">{isBreak ? 'Interval Sequence' : 'Focus Mainframe'}</span>
      </div>
    </div>
  );
};

const StatusModule = ({ icon, label, value, color }: any) => {
  const styles: any = {
    indigo: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-500/30',
    rose: 'text-rose-600 bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-500/30',
    amber: 'text-amber-600 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-500/30',
    emerald: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-500/30'
  };
  
  return (
    <div className="depth-card p-10 flex flex-col items-center justify-center space-y-6">
      <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center border-4 border-slate-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${styles[color]}`}>
        {icon}
      </div>
      <div className="text-center">
        <div className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white mono">{value}</div>
        <span className="text-xs font-black uppercase tracking-[0.2em] opacity-40 mt-1 block">{label}</span>
      </div>
    </div>
  );
};
