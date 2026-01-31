
import React, { useState, useMemo, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import EstateRegistry from './components/Architect';
import Expenses from './components/Expenses';
import Planning from './components/Planning';
import Goals from './components/Goals';
import { INITIAL_USER } from './constants';
import { UserProfile, Asset, ExpensePipe, FinancialGoal, ExpenseType, Priority, CurrencyCode } from './types';
import { translations, Language, CURRENCY_SYMBOLS } from './translations';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'estate' | 'expenses' | 'planning' | 'goals'>('dashboard');
  const [lang, setLang] = useState<Language>('ka');
  const [currency, setCurrency] = useState<CurrencyCode>('GEL');
  const [rates, setRates] = useState<Record<CurrencyCode, number>>({ GEL: 1, USD: 2.7, EUR: 2.9 });
  const [isChatOpen, setIsChatOpen] = useState(false);

  const t = translations[lang];

  // Live Exchange Rate Fetch Simulation (Realistically we'd use a real API)
  useEffect(() => {
    const fetchRates = async () => {
      try {
        // Simulating API call to get real-time rates for GEL base
        // In a real app: const response = await fetch('api.exchangerate-api.com/v4/latest/GEL');
        const simulatedData = {
          GEL: 1,
          USD: 1 / (2.65 + (Math.random() * 0.1)),
          EUR: 1 / (2.85 + (Math.random() * 0.1))
        };
        setRates(simulatedData);
      } catch (err) {
        console.error("Currency Sync Error:", err);
      }
    };
    
    fetchRates();
    const interval = setInterval(fetchRates, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const convert = (amount: number) => {
    // Input is always GEL (Base)
    return amount * rates[currency];
  };

  const formattedMoney = (amount: number) => {
    const converted = convert(amount);
    return `${converted.toLocaleString(undefined, { maximumFractionDigits: 0 })}${CURRENCY_SYMBOLS[currency]}`;
  };

  const calculatedMonthlyExpenses = useMemo(() => {
    return user.expenses.reduce((total, pipe) => {
      let monthly = 0;
      switch (pipe.interval) {
        case 'DAILY': monthly = pipe.disbursementAmount * 30; break;
        case 'WEEKLY': monthly = pipe.disbursementAmount * 4; break;
        case 'MONTHLY': monthly = pipe.disbursementAmount; break;
        case 'ONCE': monthly = pipe.disbursementAmount / 12; break; 
      }
      return total + monthly;
    }, 0);
  }, [user.expenses]);

  const userWithCalculatedData = useMemo(() => ({
    ...user,
    monthlyExpenses: calculatedMonthlyExpenses
  }), [user, calculatedMonthlyExpenses]);

  const toggleTheme = () => {
    setUser(prev => ({ ...prev, isDarkMode: !prev.isDarkMode }));
  };

  const toggleLang = () => {
    setLang(prev => prev === 'ka' ? 'en' : 'ka');
  };

  const cycleCurrency = () => {
    const codes: CurrencyCode[] = ['GEL', 'USD', 'EUR'];
    const nextIndex = (codes.indexOf(currency) + 1) % codes.length;
    setCurrency(codes[nextIndex]);
  };

  const addAsset = (asset: Asset) => {
    setUser(prev => ({ ...prev, assets: [asset, ...prev.assets] }));
  };

  const updateAsset = (updatedAsset: Asset) => {
    setUser(prev => ({
      ...prev,
      assets: prev.assets.map(a => a.id === updatedAsset.id ? updatedAsset : a)
    }));
  };

  const removeAsset = (id: string) => {
    setUser(prev => ({ ...prev, assets: prev.assets.filter(a => a.id !== id) }));
  };

  const addPipe = (pipe: ExpensePipe) => {
    setUser(prev => ({ ...prev, expenses: [pipe, ...prev.expenses] }));
  };

  const updatePipe = (updatedPipe: ExpensePipe) => {
    setUser(prev => ({
      ...prev,
      expenses: prev.expenses.map(p => p.id === updatedPipe.id ? updatedPipe : p)
    }));
  };

  const removePipe = (id: string) => {
    setUser(prev => ({ ...prev, expenses: prev.expenses.filter(p => p.id !== id) }));
  };

  const topUpPipe = (id: string, amount: number) => {
    setUser(prev => ({
      ...prev,
      expenses: prev.expenses.map(p => p.id === id ? { ...p, totalBalance: p.totalBalance + amount } : p)
    }));
  };

  const addGoal = (goal: FinancialGoal) => {
    const savingsPipe: ExpensePipe = {
      id: `pipe-goal-${goal.id}`,
      name: `${goal.name} (Savings)`,
      type: ExpenseType.SAVINGS,
      priority: Priority.HIGH,
      totalBalance: goal.monthlyTarget,
      disbursementAmount: goal.monthlyTarget,
      interval: 'MONTHLY',
      payoutTime: '10:00',
      spentThisMonth: 0,
      scheduledDay: 1,
      description: `Automated savings for: ${goal.name}`,
    };

    setUser(prev => ({ 
      ...prev, 
      goals: [goal, ...prev.goals],
      expenses: [savingsPipe, ...prev.expenses]
    }));
    setActiveTab('goals');
  };

  const updateGoal = (updatedGoal: FinancialGoal) => {
    setUser(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === updatedGoal.id ? updatedGoal : g)
    }));
  };

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { id: 'estate', label: t.estate, icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { id: 'expenses', label: t.expenses, icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'planning', label: t.planning, icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: 'goals', label: t.goals, icon: 'M13 10V3L4 14h7v7l9-11h-7z' }
  ];

  const themeClasses = user.isDarkMode 
    ? 'bg-black text-white selection:bg-blue-500/30' 
    : 'bg-slate-50 text-slate-900 selection:bg-blue-200';

  return (
    <div className={`flex flex-col md:flex-row h-screen transition-all duration-500 ${themeClasses} bank-bg`}>
      <aside className={`hidden md:flex w-20 lg:w-64 border-r flex-col items-center py-8 transition-colors duration-500 shrink-0 z-50 ${user.isDarkMode ? 'bg-gray-950/30 backdrop-blur-xl border-gray-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="mb-8 flex items-center space-x-3 group cursor-pointer px-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 ${user.isDarkMode ? 'bg-blue-600 text-white shadow-blue-600/20' : 'bg-slate-900 text-white'} group-hover:scale-110`}>
            <span className="font-black text-2xl italic tracking-tighter">X</span>
          </div>
          <span className={`hidden lg:block text-xl font-bold tracking-tight ${user.isDarkMode ? 'text-white' : 'text-slate-900'}`}>Finance</span>
        </div>

        <nav className="flex-1 space-y-2 w-full px-4">
          {navItems.map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center space-x-4 p-3 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? (user.isDarkMode ? 'bg-white/10 text-white' : 'bg-blue-50 text-blue-600') 
                  : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/40'
              }`}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} /></svg>
              <span className="hidden lg:block font-bold uppercase text-[10px] tracking-widest">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto px-4 w-full space-y-4 pb-4">
           {/* Currency Switcher */}
           <button 
             onClick={cycleCurrency} 
             className={`w-full py-4 rounded-2xl border transition-all flex flex-col items-center justify-center space-y-1 ${user.isDarkMode ? 'bg-gray-800/80 border-gray-700 hover:border-blue-500' : 'bg-white border-slate-200 hover:border-blue-500 shadow-sm'}`}
           >
             <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">{t.currency}</span>
             <div className="flex items-center space-x-2">
                <span className={`text-sm font-black ${currency === 'GEL' ? 'text-blue-500' : 'text-gray-400 opacity-30'}`}>GEL</span>
                <span className={`text-sm font-black ${currency === 'USD' ? 'text-blue-500' : 'text-gray-400 opacity-30'}`}>USD</span>
                <span className={`text-sm font-black ${currency === 'EUR' ? 'text-blue-500' : 'text-gray-400 opacity-30'}`}>EUR</span>
             </div>
             <span className="text-[7px] font-bold text-emerald-500 animate-pulse">{t.liveRates}</span>
           </button>

           <button onClick={toggleLang} className={`w-full py-3 rounded-2xl border transition-all flex items-center justify-center space-x-2 ${user.isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-slate-50 border-slate-200'}`}>
             <span className={`text-[10px] font-black ${lang === 'ka' ? 'text-blue-500' : 'text-gray-500'}`}>KA</span>
             <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
             <span className={`text-[10px] font-black ${lang === 'en' ? 'text-blue-500' : 'text-gray-500'}`}>EN</span>
           </button>

           <button onClick={toggleTheme} className={`w-full py-4 rounded-2xl border font-black text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 ${user.isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-400' : 'bg-white border-slate-200 text-slate-700 shadow-sm'}`}>
             {user.isDarkMode ? (
               <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg><span>{t.lightMode}</span></>
             ) : (
               <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg><span>{t.darkMode}</span></>
             )}
           </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-0 relative">
        <main className="flex-1 overflow-hidden relative">
          {activeTab === 'dashboard' && <Dashboard user={userWithCalculatedData} lang={lang} formattedMoney={formattedMoney} />}
          {activeTab === 'estate' && <EstateRegistry user={userWithCalculatedData} lang={lang} onAddAsset={addAsset} updateAsset={updateAsset} onRemoveAsset={removeAsset} formattedMoney={formattedMoney} />}
          {activeTab === 'expenses' && <Expenses user={userWithCalculatedData} lang={lang} onAddPipe={addPipe} onUpdatePipe={updatePipe} onRemovePipe={removePipe} onTopUpPipe={topUpPipe} formattedMoney={formattedMoney} />}
          {activeTab === 'planning' && <Planning user={userWithCalculatedData} lang={lang} onCommitGoal={addGoal} currencySymbol={CURRENCY_SYMBOLS[currency]} />}
          {activeTab === 'goals' && <Goals user={userWithCalculatedData} lang={lang} onUpdateGoal={updateGoal} formattedMoney={formattedMoney} />}
        </main>

        <nav className={`md:hidden flex items-center justify-around py-3 px-2 border-t z-50 ${user.isDarkMode ? 'bg-gray-950 border-gray-800' : 'bg-white border-slate-200'}`}>
          {navItems.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`flex flex-col items-center space-y-1 px-3 py-1 rounded-xl transition-all ${activeTab === tab.id ? (user.isDarkMode ? 'text-blue-500' : 'text-blue-600') : 'text-gray-500'}`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} /></svg>
              <span className="text-[9px] font-black uppercase tracking-tighter">{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <aside className={`fixed md:relative top-0 right-0 h-full z-[100] transition-all duration-500 ease-in-out shrink-0 overflow-hidden border-l ${isChatOpen ? 'w-full md:w-[400px] lg:w-[450px]' : 'w-0'} ${user.isDarkMode ? 'border-gray-800 bg-black/60 backdrop-blur-3xl' : 'border-slate-200 bg-white/60 backdrop-blur-3xl'}`}>
        <Chat lang={lang} onToggle={() => setIsChatOpen(false)} user={userWithCalculatedData} />
      </aside>
    </div>
  );
};

export default App;
