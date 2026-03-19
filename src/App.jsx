import React, { useState } from 'react';
import { BarChart2, Users, TrendingUp, Activity, Home, LogOut, User } from 'lucide-react';
import HomePage from './components/HomePage';
import ExecutiveSummary from './components/ExecutiveSummary';
import EnablementExecution from './components/EnablementExecution';
import CustomerExperience from './components/CustomerExperience';
import BusinessImpact from './components/BusinessImpact';

const navItems = [
  { id: 'home',       label: 'Home',                   icon: Home },
  { id: 'executive',  label: 'Executive Summary',       icon: BarChart2 },
  { id: 'enablement', label: 'Enablement & Execution',  icon: Activity },
  { id: 'customer',   label: 'Customer Experience',     icon: Users },
  { id: 'business',   label: 'Business Impact',         icon: TrendingUp },
];

const DEMO_USER = { name: 'Mounika Mantri', role: 'Brand Analytics' };

function UserWidget({ onLogout, compact = false }) {
  return (
    <div className="flex items-center gap-2 flex-shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
          <User size={13} className="text-white" />
        </div>
        {!compact && (
          <div className="hidden md:block text-right">
            <div className="text-white text-xs font-semibold leading-tight">{DEMO_USER.name}</div>
            <div className="text-blue-300 text-[10px] leading-tight">{DEMO_USER.role}</div>
          </div>
        )}
      </div>
      <button
        onClick={onLogout}
        className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-2.5 py-1.5 rounded-md transition-colors duration-150 border border-white/20"
        title="Logout"
      >
        <LogOut size={11} />
        <span className="hidden sm:block">Logout</span>
      </button>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab]   = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [timePeriod, setTimePeriod] = useState('Monthly');   // ← global time filter
  const [startDate, setStartDate] = useState({ month: 1, year: 2026 });

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('home');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#1B3A6B] flex flex-col items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-sm text-center">
          <div className="w-14 h-14 bg-[#EFF6FF] rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart2 size={28} className="text-[#1B3A6B]" />
          </div>
          <h1 className="text-xl font-bold text-[#1B3A6B] mb-1">Bluematter Analytics</h1>
          <p className="text-xs text-gray-500 mb-6">Omnichannel Measurement Dashboard</p>
          <input
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            placeholder="Email address"
            defaultValue="mounika.mantri@bluematter.com"
          />
          <input
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-5 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            type="password"
            placeholder="Password"
            defaultValue="••••••••"
          />
          <button
            onClick={() => setIsLoggedIn(true)}
            className="w-full bg-[#1B3A6B] hover:bg-[#2563EB] text-white font-semibold py-2.5 rounded-lg transition-colors duration-200 text-sm"
          >
            Sign In
          </button>
          <p className="text-[10px] text-gray-400 mt-4">Powered by Bluematter &mdash; Demo Mode</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    const tp = timePeriod;
    const onTp = setTimePeriod;
    switch (activeTab) {
      case 'home':        return <HomePage onNavigate={setActiveTab} timePeriod={tp} onTimePeriodChange={onTp} startDate={startDate} onStartDateChange={setStartDate} />;
      case 'executive':   return <ExecutiveSummary timePeriod={tp} onTimePeriodChange={onTp} startDate={startDate} onStartDateChange={setStartDate} />;
      case 'enablement':  return <EnablementExecution timePeriod={tp} onTimePeriodChange={onTp} startDate={startDate} onStartDateChange={setStartDate} />;
      case 'customer':    return <CustomerExperience timePeriod={tp} onTimePeriodChange={onTp} startDate={startDate} onStartDateChange={setStartDate} />;
      case 'business':    return <BusinessImpact timePeriod={tp} onTimePeriodChange={onTp} startDate={startDate} onStartDateChange={setStartDate} />;
      default:            return <HomePage onNavigate={setActiveTab} timePeriod={tp} onTimePeriodChange={onTp} startDate={startDate} onStartDateChange={setStartDate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {activeTab === 'home' ? (
        <header className="bg-[#1B3A6B] shadow-lg">
          <div className="max-w-screen-2xl mx-auto px-6 py-5">
            <div className="flex items-center justify-between">
              {/* Left: Brand */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#2563EB] rounded-lg flex items-center justify-center flex-shrink-0">
                  <BarChart2 size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-[#93C5FD] text-xs font-semibold tracking-widest uppercase">Bluematter Analytics</div>
                  <div className="text-white/60 text-[10px]">Nexaflor · Launch Analytics · 2026</div>
                </div>
              </div>
              {/* Center: Title */}
              <div className="text-center hidden md:block">
                <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
                  Omnichannel Measurement Dashboard
                </h1>
              </div>
              {/* Right: User */}
              <UserWidget onLogout={handleLogout} />
            </div>
            <h1 className="text-xl font-bold text-white text-center mt-3 md:hidden">
              Omnichannel Measurement Dashboard
            </h1>
          </div>
        </header>
      ) : (
        <nav className="bg-[#1B3A6B] shadow-lg sticky top-0 z-40">
          <div className="max-w-screen-2xl mx-auto px-4">
            <div className="flex items-center h-12 gap-2">
              <button
                onClick={() => setActiveTab('home')}
                className="flex items-center gap-2 mr-2 flex-shrink-0 hover:opacity-80 transition-opacity"
              >
                <div className="w-7 h-7 bg-[#2563EB] rounded-md flex items-center justify-center">
                  <Home size={14} className="text-white" />
                </div>
                <span className="text-white font-bold text-sm hidden sm:block">Bluematter</span>
              </button>

              <div className="mr-2 hidden lg:block">
                <span className="bg-[#0891B2] text-white text-xs font-semibold px-2 py-0.5 rounded">Nexaflor</span>
              </div>

              <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-hide flex-1">
                {navItems.filter(n => n.id !== 'home').map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-all duration-150 whitespace-nowrap flex-shrink-0 ${
                        isActive
                          ? 'bg-[#2563EB] text-white shadow-md'
                          : 'text-blue-200 hover:bg-[#2563EB]/30 hover:text-white'
                      }`}
                    >
                      <Icon size={13} />
                      <span className="hidden sm:block">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <UserWidget onLogout={handleLogout} compact />
            </div>
          </div>
        </nav>
      )}

      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
}
