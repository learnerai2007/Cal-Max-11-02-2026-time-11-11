
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  unit?: string;
}

export const TextField: React.FC<InputProps> = ({ label, error, unit, className = '', ...props }) => (
  <div className={`space-y-3 ${className}`}>
    <label className="block text-xs font-black text-slate-500 uppercase tracking-[0.25em] ml-1">
      {label}
    </label>
    <div className="relative group">
      <input
        className="w-full depth-button bg-white dark:bg-slate-900 px-6 py-5 text-base font-black focus:outline-none rounded-[1.5rem]"
        {...props}
      />
      {unit && (
        <div className="absolute right-6 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-900 dark:border-white/20 text-xs font-black uppercase tracking-tighter">
          {unit}
        </div>
      )}
    </div>
    {error && <p className="text-xs font-bold text-rose-500 ml-1">{error}</p>}
  </div>
);

export const SliderField: React.FC<InputProps & { min: number, max: number, step?: number }> = ({ label, unit, min, max, value, onChange, ...props }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end px-2">
        <label className="text-xs font-black text-slate-500 uppercase tracking-[0.25em]">
          {label}
        </label>
        <div className="flex items-baseline space-x-2">
          <span className="mono text-3xl font-black text-indigo-600 dark:text-indigo-400">{value}</span>
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{unit}</span>
        </div>
      </div>
      <div className="relative h-10 flex items-center group px-1">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={onChange}
          className="w-full h-4 bg-slate-200 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-600 focus:outline-none border-4 border-slate-900 dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          {...props}
        />
      </div>
      <div className="flex justify-between px-2">
        <span className="text-[10px] font-black text-slate-400 mono opacity-60">{min}</span>
        <span className="text-[10px] font-black text-slate-400 mono opacity-60">{max}</span>
      </div>
    </div>
  );
};
