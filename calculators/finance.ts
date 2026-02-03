
import { CalculatorDef } from '../types';

export const FINANCE_CALCULATORS: CalculatorDef[] = [
  {
    id: 'venture-runway',
    name: 'Venture Runway',
    description: 'Calculate how many months of operation your business has based on cash reserves and burn rate.',
    category: 'Finance',
    icon: 'Rocket',
    inputs: [
      { id: 'cash', label: 'Cash on Hand', type: 'currency', defaultValue: 100000, unit: '$' },
      { id: 'revenue', label: 'Monthly Revenue', type: 'currency', defaultValue: 5000, unit: '$' },
      { id: 'expenses', label: 'Monthly Expenses', type: 'currency', defaultValue: 25000, unit: '$' },
    ],
    calculate: (inputs) => {
      const cash = Number(inputs.cash);
      const rev = Number(inputs.revenue);
      const exp = Number(inputs.expenses);
      const netBurn = exp - rev;
      const runway = netBurn > 0 ? cash / netBurn : Infinity;
      return { runway, netBurn, isSustainable: netBurn <= 0 };
    },
    formatResults: (raw) => [
      { id: 'runway', label: 'Runway Length', value: typeof raw.runway === 'number' && isFinite(raw.runway) ? (raw.runway as number).toFixed(1) : '∞', type: 'text', unit: 'Months', highlight: true },
      { id: 'burn', label: 'Net Monthly Burn', value: raw.netBurn as number, type: 'currency' },
      { id: 'status', label: 'Sustainability', value: raw.isSustainable ? 'Default Alive' : 'Default Dead', type: 'text' }
    ],
    getChartData: (raw) => ({
      type: 'bar',
      data: [
        { name: 'Runway (Months)', value: typeof raw.runway === 'number' && isFinite(raw.runway) ? raw.runway : 12 }
      ],
      title: 'Operational Lifespan'
    })
  },
  {
    id: 'mortgage-calculator',
    name: 'Mortgage Mainframe',
    description: 'Deconstruct your real estate debt into principal, interest, and tactical tax buffers.',
    category: 'Finance',
    icon: 'Home',
    inputs: [
      { id: 'homeValue', label: 'Asset Value', type: 'currency', defaultValue: 300000, unit: '$' },
      { id: 'downPayment', label: 'Capital Injection', type: 'currency', defaultValue: 60000, unit: '$' },
      { id: 'rate', label: 'Yield Rate', type: 'slider', defaultValue: 6.5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'term', label: 'Amortization Horizon', type: 'select', defaultValue: 30, options: [{label: '30 Years', value: 30}, {label: '15 Years', value: 15}, {label: '10 Years', value: 10}] },
      { id: 'propertyTax', label: 'Annual Tax Liability', type: 'currency', defaultValue: 3000, unit: '$' },
    ],
    calculate: (inputs) => {
      const p = Number(inputs.homeValue) - Number(inputs.downPayment);
      const r = (Number(inputs.rate) / 100) / 12;
      const n = Number(inputs.term) * 12;
      const emi = p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const monthlyTax = Number(inputs.propertyTax) / 12;
      return { monthlyPayment: emi + monthlyTax, principalInterest: emi, tax: monthlyTax, totalLoan: p };
    },
    formatResults: (raw) => [
      { id: 'total', label: 'Total Monthly Outflow', value: raw.monthlyPayment as number, type: 'currency', highlight: true },
      { id: 'pi', label: 'P & I Allocation', value: raw.principalInterest as number, type: 'currency' },
      { id: 'tax', label: 'Tax Reservoir', value: raw.tax as number, type: 'currency' }
    ],
    getChartData: (raw) => ({
      type: 'pie',
      data: [
        { name: 'Principal/Interest', value: raw.principalInterest as number, fill: '#6366f1' },
        { name: 'Property Tax', value: raw.tax as number, fill: '#94a3b8' }
      ]
    })
  },
  {
    id: 'sip-calculator',
    name: 'Wealth Compounder',
    description: 'Project the exponential expansion of monthly capital injections over time.',
    category: 'Finance',
    icon: 'TrendingUp',
    inputs: [
      { id: 'monthly', label: 'Strategic Inflow', type: 'currency', defaultValue: 500, unit: '$' },
      { id: 'rate', label: 'Projected Alpha', type: 'slider', defaultValue: 12, min: 1, max: 30, unit: '%' },
      { id: 'years', label: 'Time Horizon', type: 'slider', defaultValue: 10, min: 1, max: 40, unit: 'Years' },
    ],
    calculate: (inputs) => {
      const p = Number(inputs.monthly);
      const r = (Number(inputs.rate) / 100) / 12;
      const n = Number(inputs.years) * 12;
      const fv = p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      const invested = p * n;
      return { futureValue: fv, invested, wealthGained: fv - invested };
    },
    formatResults: (raw) => [
      { id: 'fv', label: 'Terminal Value', value: raw.futureValue as number, type: 'currency', highlight: true },
      { id: 'inv', label: 'Total Committed', value: raw.invested as number, type: 'currency' },
      { id: 'gain', label: 'Net Wealth Expansion', value: raw.wealthGained as number, type: 'currency' }
    ]
  }
];
