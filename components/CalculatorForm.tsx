
import React, { useState } from 'react';
import { CalculatorDef, CalculatorInput } from '../types';
import { TextField, SliderField } from './ui/Input';
import { Delete, Divide, Minus, Plus, X, Equal, Hash, RotateCcw } from 'lucide-react';

interface CalculatorFormProps {
  calculator: CalculatorDef;
  values: Record<string, any>;
  onChange: (id: string, value: any) => void;
}

export const CalculatorForm: React.FC<CalculatorFormProps> = ({ calculator, values, onChange }) => {
  if (calculator.id === 'math-basic' || calculator.id === 'math-scientific') {
    return <PhysicalInterface calculator={calculator} values={values} onChange={onChange} />;
  }

  return (
    <div className="space-y-10 animate-fade-up">
      <div className="grid grid-cols-1 gap-10">
        {calculator.inputs.map((input, idx) => {
          const commonProps = {
            key: input.id,
            label: input.label,
            style: { animationDelay: `${idx * 0.05}s` }
          };

          if (input.type === 'slider') {
            return (
              <SliderField
                {...commonProps}
                min={input.min || 0}
                max={input.max || 100}
                step={input.step || 1}
                unit={input.unit}
                value={values[input.id] ?? input.defaultValue}
                onChange={(e) => onChange(input.id, Number(e.target.value))}
              />
            );
          }

          if (input.type === 'select') {
            return (
              <div key={input.id} className="flex flex-col space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] opacity-40 ml-1">
                  {input.label}
                </label>
                <select
                  value={values[input.id] ?? input.defaultValue}
                  onChange={(e) => onChange(input.id, e.target.value)}
                  className="w-full depth-button bg-white dark:bg-slate-900 px-6 py-4 text-sm font-black focus:outline-none appearance-none"
                >
                  {input.options?.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            );
          }

          const isNumeric = input.type === 'number' || input.type === 'currency';
          return (
            <TextField
              {...commonProps}
              type={isNumeric ? 'number' : 'text'}
              unit={input.unit}
              value={values[input.id] ?? input.defaultValue}
              onChange={(e) => {
                const val = e.target.value;
                onChange(input.id, isNumeric ? (val === '' ? '' : Number(val)) : val);
              }}
              placeholder={input.description}
            />
          );
        })}
      </div>
    </div>
  );
};

const PhysicalInterface: React.FC<CalculatorFormProps> = ({ calculator, values, onChange }) => {
  const [internalDisplay, setInternalDisplay] = useState('0');
  const [history, setHistory] = useState('');
  const [lastOp, setLastOp] = useState<string | null>(null);
  const [operand, setOperand] = useState<number | null>(null);
  const [waiting, setWaiting] = useState(false);

  const handleKey = (key: string | number) => {
    if (window.navigator?.vibrate) window.navigator.vibrate(5);
    const k = key.toString();

    if (k === 'AC') {
      setInternalDisplay('0');
      setHistory('');
      setOperand(null);
      setLastOp(null);
      setWaiting(false);
      onChange('num1', 0);
      return;
    }

    if (!isNaN(Number(k)) || k === '.') {
      if (waiting) {
        setInternalDisplay(k === '.' ? '0.' : k);
        setWaiting(false);
      } else {
        setInternalDisplay(internalDisplay === '0' && k !== '.' ? k : internalDisplay + k);
      }
      return;
    }

    const currentVal = parseFloat(internalDisplay);
    
    if (k === '=') {
      if (lastOp && operand !== null) {
        let res = 0;
        switch(lastOp) {
          case '+': res = operand + currentVal; break;
          case '-': res = operand - currentVal; break;
          case '×': res = operand * currentVal; break;
          case '÷': res = currentVal !== 0 ? operand / currentVal : 0; break;
        }
        const resStr = Number.isInteger(res) ? res.toString() : res.toFixed(4);
        setInternalDisplay(resStr.slice(0, 12));
        setHistory(`${operand} ${lastOp} ${currentVal} =`);
        setOperand(null);
        setLastOp(null);
        onChange('num1', res);
      }
      return;
    }

    setOperand(currentVal);
    setLastOp(k);
    setWaiting(true);
    setHistory(`${currentVal} ${k}`);
  };

  const isSci = calculator.id === 'math-scientific';

  const basicButtons = [
    { label: 'AC', type: 'func', span: 2 }, { label: 'DEL', type: 'func' }, { label: '÷', type: 'op' },
    { label: '7', type: 'num' }, { label: '8', type: 'num' }, { label: '9', type: 'num' }, { label: '×', type: 'op' },
    { label: '4', type: 'num' }, { label: '5', type: 'num' }, { label: '6', type: 'num' }, { label: '-', type: 'op' },
    { label: '1', type: 'num' }, { label: '2', type: 'num' }, { label: '3', type: 'num' }, { label: '+', type: 'op' },
    { label: '0', type: 'num', span: 2 }, { label: '.', type: 'num' }, { label: '=', type: 'eq' }
  ];

  const sciButtons = [
    { label: 'sin', type: 'sci' }, { label: 'cos', type: 'sci' }, { label: 'tan', type: 'sci' }, { label: '√', type: 'sci' },
    ...basicButtons
  ];

  const buttons = isSci ? sciButtons : basicButtons;

  return (
    <div className="flex flex-col items-center space-y-12 w-full max-w-sm mx-auto animate-fade-up">
      <div className="w-full bg-indigo-600 depth-card rounded-[3.5rem] p-8 border-4 border-slate-900 dark:border-white group">
        
        {/* Hardware-Style LCD */}
        <div className="lcd-viewport rounded-[2rem] p-8 h-40 mb-8 flex flex-col items-end justify-center">
          <div className="text-xs font-black uppercase opacity-50 mb-2 mono tracking-wider">{history || 'ENGINE READY'}</div>
          <div className="text-5xl font-black mono tracking-tighter truncate w-full text-right leading-none">{internalDisplay}</div>
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-black/10 rounded-full" />
        </div>

        {/* Mechanical Keypad */}
        <div className="grid grid-cols-4 gap-4">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={() => handleKey(btn.label)}
              className={`
                ${btn.span === 2 ? 'col-span-2' : 'col-span-1'}
                h-16 rounded-[1.5rem] flex items-center justify-center font-black depth-button transition-all
                ${btn.type === 'num' ? 'bg-white text-slate-900' : 
                  btn.type === 'op' ? 'bg-amber-400 text-slate-900' :
                  btn.type === 'eq' ? 'bg-rose-500 text-white' :
                  btn.type === 'sci' ? 'bg-indigo-700 text-white text-[11px] uppercase tracking-widest' :
                  'bg-indigo-300 text-indigo-950'}
              `}
            >
              {btn.label === '÷' ? <Divide size={22} strokeWidth={3} /> :
               btn.label === '×' ? <X size={22} strokeWidth={3} /> :
               btn.label === '-' ? <Minus size={22} strokeWidth={3} /> :
               btn.label === '+' ? <Plus size={22} strokeWidth={3} /> :
               btn.label === '=' ? <Equal size={22} strokeWidth={3} /> :
               btn.label}
            </button>
          ))}
        </div>

        {/* Gloss Overlay for Material Feel */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent -skew-y-12 pointer-events-none" />
      </div>

      <div className="flex items-center space-x-3 text-xs font-black uppercase tracking-[0.25em] text-slate-500 bg-white/5 px-8 py-3 rounded-full border border-white/10">
        <Hash size={16} className="text-indigo-600 animate-pulse" />
        <span>Hardware Sync Enabled</span>
      </div>
    </div>
  );
};
