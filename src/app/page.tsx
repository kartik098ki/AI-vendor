"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Train, BrainCircuit, Bell, Search, Clock, MapPin, 
  AlertTriangle, IndianRupee, Zap, TrendingUp, TrendingDown,
  ShoppingBag, Package, CheckCircle2, ChevronRight, UserCircle, Bot, X, Send,
  Wifi, Activity, ArrowUpRight, ShieldCheck, Map, Settings, PieChart, RefreshCcw, WifiHigh, Sparkles, Server, Cpu, Database, ChevronDown, Radio, Users, CloudRain, ThermometerSun, Check
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from 'recharts';

// --- INITIAL MOCK DATA ---
const initialZonalSalesData = [
  { time: '08:00', Northern: 45000, Southern: 38000, Western: 52000, Eastern: 31000, Central: 48000 },
  { time: '10:00', Northern: 65000, Southern: 58000, Western: 72000, Eastern: 41000, Central: 68000 },
  { time: '12:00', Northern: 125000, Southern: 98000, Western: 132000, Eastern: 81000, Central: 118000 },
  { time: '14:00', Northern: 145000, Southern: 118000, Western: 152000, Eastern: 95000, Central: 138000 },
  { time: '16:00', Northern: 85000, Southern: 78000, Western: 92000, Eastern: 61000, Central: 88000 },
  { time: '18:00', Northern: 115000, Southern: 98000, Western: 122000, Eastern: 85000, Central: 108000 },
  { time: '20:00', Northern: 155000, Southern: 128000, Western: 162000, Eastern: 105000, Central: 148000 },
  { time: '22:00', Northern: 185000, Southern: 138000, Western: 192000, Eastern: 115000, Central: 158000 }
];

const financialBreakdownData = [
  { name: 'Northern', gmv: 4.5, profit: 1.2, costs: 0.8 },
  { name: 'Western', gmv: 5.2, profit: 1.5, costs: 1.0 },
  { name: 'Central', gmv: 4.8, profit: 1.3, costs: 0.9 },
  { name: 'Southern', gmv: 3.8, profit: 0.9, costs: 0.7 },
  { name: 'Eastern', gmv: 3.1, profit: 0.8, costs: 0.6 },
];

const initialLiveTrainsData = [
  { id: '22436', name: 'Vande Bharat', route: 'NDLS → BSB', zone: 'NR', status: 'On Time', speed: 130, storesOnboard: 8, inventoryHealth: 35, nextStation: 'Kanpur', eta: '45m', progress: 65, lat: 26.5, lng: 80.3, inventory: [{name: 'Water Bottles', qty: 12}, {name: 'Veg Thali', qty: 4}, {name: 'Snacks', qty: 45}] },
  { id: '12951', name: 'Mumbai Rajdhani', route: 'MMCT → NDLS', zone: 'WR', status: 'On Time', speed: 110, storesOnboard: 12, inventoryHealth: 88, nextStation: 'Surat', eta: '1h 15m', progress: 20, lat: 21.1, lng: 72.8, inventory: [{name: 'Water Bottles', qty: 150}, {name: 'Veg Thali', qty: 85}, {name: 'Snacks', qty: 120}] },
  { id: '12004', name: 'Shatabdi Exp', route: 'LKO → NDLS', zone: 'NR', status: 'Delayed', speed: 90, storesOnboard: 6, inventoryHealth: 62, nextStation: 'Ghaziabad', eta: '20m', progress: 85, lat: 28.6, lng: 77.4, inventory: [{name: 'Water Bottles', qty: 45}, {name: 'Veg Thali', qty: 12}, {name: 'Snacks', qty: 30}] },
  { id: '12627', name: 'Karnataka Exp', route: 'SBC → NDLS', zone: 'SWR', status: 'On Time', speed: 85, storesOnboard: 10, inventoryHealth: 25, nextStation: 'Bhopal', eta: '2h 10m', progress: 40, lat: 23.2, lng: 77.4, inventory: [{name: 'Water Bottles', qty: 5}, {name: 'Veg Thali', qty: 2}, {name: 'Snacks', qty: 10}] },
  { id: '12269', name: 'Duronto Exp', route: 'MAS → NZM', zone: 'SR', status: 'On Time', speed: 100, storesOnboard: 8, inventoryHealth: 75, nextStation: 'Vijayawada', eta: '3h', progress: 15, lat: 16.5, lng: 80.6, inventory: [{name: 'Water Bottles', qty: 80}, {name: 'Veg Thali', qty: 40}, {name: 'Snacks', qty: 60}] },
];

const mockStaffData = [
  { id: 'V-1042', name: 'Ramesh Kumar', location: 'NDLS Kiosk 4', status: 'Active Shift', deliveries: 142, rating: 4.8 },
  { id: 'V-0891', name: 'Suresh Singh', location: 'Train 22436', status: 'Onboard', deliveries: 85, rating: 4.9 },
  { id: 'V-2204', name: 'Amit Patel', location: 'Surat Hub', status: 'Resting', deliveries: 320, rating: 4.6 },
  { id: 'V-1198', name: 'Priya Sharma', location: 'Bhopal Base', status: 'Active Shift', deliveries: 215, rating: 5.0 },
  { id: 'V-0755', name: 'Rahul Verma', location: 'Train 12951', status: 'Onboard', deliveries: 64, rating: 4.7 },
];

const StatCard = ({ title, value, change, isPositive, icon: Icon, trend, delay, glowColor, subtext }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5, scale: 1.02 }}
    className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden group shadow-lg flex flex-col justify-between"
  >
    <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}
         style={{ backgroundColor: glowColor || (isPositive ? '#10b981' : '#f43f5e') }} />
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center text-indigo-400 group-hover:text-indigo-300 transition-colors shadow-inner">
        <Icon className="w-6 h-6" />
      </div>
      <div className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm ${isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
        {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {change}
      </div>
    </div>
    <div className="space-y-1 relative z-10 mt-auto">
      <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
      <motion.div 
        key={value}
        initial={{ opacity: 0.5, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-black text-white tracking-tight flex items-baseline gap-2"
      >
        {value} {subtext && <span className="text-sm font-bold text-slate-500">{subtext}</span>}
      </motion.div>
      <p className="text-xs text-slate-500 font-medium">{trend}</p>
    </div>
  </motion.div>
);

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState('command');
  const [currentTime, setCurrentTime] = useState('');
  
  // LIVE SYSTEM STATE
  const [totalRevenue, setTotalRevenue] = useState(2145000);
  const [activeTrainsCount, setActiveTrainsCount] = useState(1324);
  const [totalStores, setTotalStores] = useState(3840);
  const [zonalSales, setZonalSales] = useState(initialZonalSalesData);
  const [liveTrains, setLiveTrains] = useState(initialLiveTrainsData);
  const [selectedTrain, setSelectedTrain] = useState<any>(null); // Interactive Sidepanel state
  
  // ADVANCED AI & FINANCIAL STATE
  const [aiSavings, setAiSavings] = useState(145200);
  const [aiLogs, setAiLogs] = useState<{id: number, time: string, msg: string, train: string, approved: boolean}[]>([]);
  const [livePopup, setLivePopup] = useState<any>(null);
  const [serverMetrics, setServerMetrics] = useState({ ping: 42, cpu: 12, memory: 45 });

  const zoneStats = [
    { name: 'Western', code: 'WR', sales: `₹${(totalRevenue * 0.25 / 100000).toFixed(1)}L`, profit: '₹1.5L', stores: Math.floor(totalStores*0.3), trains: Math.floor(activeTrainsCount*0.25), trend: '+15%', color: '#3b82f6' },
    { name: 'Northern', code: 'NR', sales: `₹${(totalRevenue * 0.22 / 100000).toFixed(1)}L`, profit: '₹1.2L', stores: Math.floor(totalStores*0.25), trains: Math.floor(activeTrainsCount*0.22), trend: '+12%', color: '#8b5cf6' },
    { name: 'Central', code: 'CR', sales: `₹${(totalRevenue * 0.20 / 100000).toFixed(1)}L`, profit: '₹1.3L', stores: Math.floor(totalStores*0.2), trains: Math.floor(activeTrainsCount*0.2), trend: '+8%', color: '#ec4899' },
    { name: 'Southern', code: 'SR', sales: `₹${(totalRevenue * 0.18 / 100000).toFixed(1)}L`, profit: '₹0.9L', stores: Math.floor(totalStores*0.15), trains: Math.floor(activeTrainsCount*0.18), trend: '+5%', color: '#10b981' },
    { name: 'Eastern', code: 'ER', sales: `₹${(totalRevenue * 0.15 / 100000).toFixed(1)}L`, profit: '₹0.8L', stores: Math.floor(totalStores*0.1), trains: Math.floor(activeTrainsCount*0.15), trend: '-2%', color: '#f59e0b' },
  ];

  useEffect(() => {
    // Clock
    const fastInterval = setInterval(() => {
       const now = new Date();
       setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);

    // AUTONOMOUS AI SIMULATOR
    const simInterval = setInterval(() => {
       // Financial Fluctuation
       const revBump = Math.floor(Math.random() * 850) + 50;
       setTotalRevenue(prev => prev + revBump);
       setAiSavings(prev => prev + Math.floor(revBump * 0.12)); // AI saves 12% by stopping wastage
       
       // Server Metrics Fluctuation
       setServerMetrics({
         ping: Math.floor(Math.random() * 15) + 35,
         cpu: Math.floor(Math.random() * 30) + 15,
         memory: Math.floor(Math.random() * 5) + 42
       });

       // Trains Fluctuation (Speed & Map Movement)
       setLiveTrains(prev => prev.map(train => ({
          ...train,
          speed: Math.max(0, train.speed + (Math.floor(Math.random() * 7) - 3)),
          inventoryHealth: Math.max(5, train.inventoryHealth - (Math.random() > 0.6 ? 1 : 0)),
          progress: train.progress >= 100 ? 0 : train.progress + Math.random() * 0.5,
          lat: train.lat + (Math.random() * 0.1 - 0.05), // Jiggle map dots
          lng: train.lng + (Math.random() * 0.1 - 0.05)
       })));

       // Interactive AI Actions (15% chance per tick to generate a pending action)
       if (Math.random() > 0.85) {
          const trains = ["Rajdhani (12951)", "Vande Bharat (22436)", "Duronto (12269)", "Shatabdi (12004)"];
          const items = ["Water Bottles", "Veg Thalis", "Cold Drinks", "Snack Packs"];
          const hubs = ["Surat Hub", "Kanpur Central", "Bhopal Base Kitchen", "Ghaziabad"];
          
          const train = trains[Math.floor(Math.random() * trains.length)];
          const item = items[Math.floor(Math.random() * items.length)];
          const hub = hubs[Math.floor(Math.random() * hubs.length)];
          const amount = Math.floor(Math.random() * 150) + 50;
          
          const msg = `AI recommends dispatching ${amount} units of ${item} to ${hub}.`;
          const newLog = { id: Date.now(), time: new Date().toLocaleTimeString(), msg, train, approved: false };
          
          setAiLogs(prev => [newLog, ...prev].slice(0, 8)); // Keep last 8 logs
          setLivePopup(newLog);
          setTimeout(() => setLivePopup(null), 4000); // Hide popup after 4s
       }
    }, 2500);

    // Update Zonal Chart Last Point every 5 seconds
    const chartInterval = setInterval(() => {
      setZonalSales(prev => {
        const newData = [...prev];
        const lastIndex = newData.length - 1;
        newData[lastIndex] = {
          ...newData[lastIndex],
          Northern: newData[lastIndex].Northern + Math.floor(Math.random() * 1000),
          Western: newData[lastIndex].Western + Math.floor(Math.random() * 1200),
          Central: newData[lastIndex].Central + Math.floor(Math.random() * 800),
        };
        return newData;
      });
    }, 5000);

    return () => {
      clearInterval(fastInterval);
      clearInterval(simInterval);
      clearInterval(chartInterval);
    };
  }, []);

  const approveAiAction = (id: number) => {
    setAiLogs(prev => prev.map(log => log.id === id ? { ...log, approved: true } : log));
  };

  const tabs = [
    { id: 'command', name: 'Zonal Command', icon: LayoutDashboard },
    { id: 'inventory', name: 'AI Automations', icon: BrainCircuit },
    { id: 'trains', name: 'Live Radar', icon: Map },
    { id: 'staff', name: 'Vendors & Staff', icon: Users },
    { id: 'financials', name: 'Financials', icon: PieChart },
  ];

  const formatCurrency = (val: number) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)}L`;
    return `₹${val.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-[#050914] text-slate-50 flex flex-col font-sans overflow-hidden">
      
      {/* Global System Ticker Marquee */}
      <div className="h-8 bg-indigo-600 border-b border-indigo-500/50 flex items-center overflow-hidden whitespace-nowrap relative z-50 shadow-md shrink-0">
         <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-indigo-600 to-transparent z-10" />
         <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-indigo-600 to-transparent z-10" />
         <div className="bg-indigo-700 h-full px-3 text-xs font-black uppercase tracking-widest flex items-center shrink-0 border-r border-indigo-500/50 z-20 text-white">
            <Radio className="w-4 h-4 mr-2 animate-pulse" /> NETWORK LIVE
         </div>
         <motion.div 
           className="flex items-center gap-10 text-[10px] font-mono tracking-widest text-indigo-100 uppercase pl-10"
           animate={{ x: [0, -2000] }}
           transition={{ ease: "linear", duration: 30, repeat: Infinity }}
         >
           {[...Array(5)].map((_, i) => (
             <React.Fragment key={i}>
                <span>[SYNC] WR-ZONAL-DB -&gt; 14.2ms</span>
                <span className="text-emerald-300">[SEC] SSL HANDSHAKE VALID</span>
                <span>[INVENTORY] 1,450 POS PACKETS RECEIVED</span>
                <span>[AI-CORE] PREDICTIVE MODEL V4.2 ACTIVE</span>
                <span className="text-amber-300">[WARN] HIGH TRAFFIC ON NDLS HUB SERVER</span>
             </React.Fragment>
           ))}
         </motion.div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Background Animated Blobs */}
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse duration-[10s]" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse duration-[12s]" />

        {/* Sidebar Navigation */}
        <aside className="w-20 lg:w-64 border-r border-slate-800/50 bg-[#0a0f1c]/90 backdrop-blur-3xl flex flex-col h-full z-30 transition-all duration-300 shrink-0">
          <div className="h-24 flex items-center justify-center lg:justify-start lg:px-8 border-b border-slate-800/50">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-[0_0_30px_#6366f140]">
                  <Train className="w-6 h-6 text-white" />
                </div>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-[#0a0f1c] rounded-full animate-pulse" />
              </div>
              <div className="hidden lg:block">
                <span className="font-black text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">RailQuick</span>
                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block -mt-1 flex items-center gap-1">
                   <WifiHigh className="w-3 h-3" /> AI Core Active
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 flex-1 space-y-3 mt-6">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 lg:px-4 hidden lg:block">System Modules</div>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-4 rounded-2xl transition-all duration-300 relative group overflow-hidden ${
                    isActive 
                      ? 'bg-indigo-500/10 text-indigo-300 font-bold border border-indigo-500/20 shadow-[0_0_20px_#6366f110]' 
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-white border border-transparent'
                  }`}
                >
                  {isActive && (
                     <motion.div layoutId="sidebar-glow" className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent opacity-50" />
                  )}
                  <Icon className={`w-6 h-6 relative z-10 transition-transform duration-300 ${isActive ? 'text-indigo-400 scale-110' : 'text-slate-500 group-hover:scale-110 group-hover:text-slate-300'}`} />
                  <span className="hidden lg:block relative z-10 tracking-wide">{tab.name}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeTabIndicator" 
                      className="absolute left-0 w-1.5 h-10 bg-indigo-500 rounded-r-full shadow-[0_0_10px_#6366f1]" 
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Server Status Overlay */}
          <div className="p-4 border-t border-slate-800/50 hidden lg:block">
             <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 px-2">Live Telemetry</div>
             <div className="space-y-3 px-2">
               <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                  <span className="flex items-center gap-1.5"><Server className="w-3.5 h-3.5 text-emerald-400"/> Ping</span>
                  <span>{serverMetrics.ping}ms</span>
               </div>
               <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                  <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-indigo-400"/> Core Load</span>
                  <span>{serverMetrics.cpu}%</span>
               </div>
               <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                  <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-purple-400"/> API Sync</span>
                  <span>{serverMetrics.memory}%</span>
               </div>
             </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col relative z-10 overflow-hidden">
          
          {/* Top Header */}
          <header className="h-24 border-b border-slate-800/50 bg-[#050914]/80 backdrop-blur-2xl flex items-center justify-between px-6 lg:px-10 sticky top-0 z-20 shrink-0">
            <div className="flex items-center gap-6 flex-1">
              <h2 className="text-xl font-bold text-white hidden md:block w-48 truncate">{tabs.find(t => t.id === activeTab)?.name}</h2>
              <div className="relative w-full max-w-xl group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                   <Search className="w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                </div>
                <input 
                  type="text" 
                  placeholder="Search by Train No, PNR, Station Code or Zone..." 
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-full pl-12 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:bg-slate-900 transition-all shadow-inner"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                   <kbd className="hidden sm:inline-block border border-slate-700 rounded-md px-2 py-0.5 text-xs text-slate-500 font-mono">⌘K</kbd>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 ml-4">
               <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full font-mono text-sm tracking-wider text-slate-300">
                  <Clock className="w-4 h-4 text-indigo-400" />
                  {currentTime || "12:00:00 PM"}
               </div>
               
               {/* Live User Profile */}
               <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg border border-white/10">
                     <UserCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="hidden md:block">
                     <div className="text-sm font-bold text-white leading-none mb-1">Chief Logistics</div>
                     <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest leading-none">Level 4 Access</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-500 ml-2 cursor-pointer" />
               </div>
            </div>
          </header>

          {/* Dynamic Inner Content */}
          <div className="flex-1 overflow-y-auto p-6 lg:p-10 scrollbar-hide">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.98 }}
                transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
                className="max-w-[1600px] mx-auto w-full h-full"
              >
                {/* TAB 1: ZONAL COMMAND */}
                {activeTab === 'command' && (
                  <div className="space-y-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                      <div>
                        <h1 className="text-4xl sm:text-5xl font-black text-white mb-2 tracking-tight">Pan-India Operations</h1>
                        <p className="text-slate-400 text-lg">Central command overview and live weather impacts.</p>
                      </div>
                      <div className="px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-bold flex items-center gap-2 shadow-[0_0_20px_#10b98120]">
                         <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                         </span>
                         System Live & Syncing
                      </div>
                    </div>

                    {/* Top Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                      <StatCard title="Live Revenue (Today)" value={formatCurrency(totalRevenue)} change="+14.5%" isPositive={true} icon={IndianRupee} trend="Across 5 Zones" delay={0.1} glowColor="#8b5cf6" />
                      <StatCard title="Total Trains Running" value={activeTrainsCount.toLocaleString()} change="Active Now" isPositive={true} icon={Train} trend="Currently in transit" delay={0.2} glowColor="#3b82f6" />
                      <StatCard title="Total Stores Online" value={totalStores.toLocaleString()} change="Syncing" isPositive={true} icon={ShoppingBag} trend="Kiosks & Vendors" delay={0.3} glowColor="#10b981" />
                      <StatCard title="AI Interventions" value="1,240" change="Autonomous" isPositive={true} icon={BrainCircuit} trend="Automated restocks today" delay={0.4} glowColor="#ec4899" />
                    </div>

                    <div className="grid xl:grid-cols-3 gap-8 pb-10">
                      {/* Main Zonal Chart */}
                      <div className="xl:col-span-2 bg-[#0a0f1c] border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group flex flex-col">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-indigo-500/10 transition-colors duration-700" />
                        <div className="flex justify-between items-center mb-8 relative z-10">
                          <div>
                            <h2 className="text-2xl font-bold text-white tracking-tight">Live Zonal Sales Trajectory</h2>
                            <p className="text-slate-400 mt-1">Real-time tracking of gross merchandise value across railway zones.</p>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-bold bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-emerald-400 shadow-inner">
                            <Activity className="w-4 h-4 animate-pulse" /> Live Streaming
                          </div>
                        </div>
                        <div className="flex-1 min-h-[300px] w-full relative z-10">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={zonalSales} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                              <defs>
                                <linearGradient id="colorNR" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorWR" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                              <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickMargin={10} />
                              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val: number) => `₹${val/1000}k`} tickMargin={10} />
                              <RechartsTooltip 
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '16px', color: '#f8fafc', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)' }}
                                itemStyle={{ color: '#f8fafc', fontWeight: 'bold' }}
                              />
                              <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
                              <Area type="monotone" name="Western Railway" dataKey="Western" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorWR)" animationDuration={1000} />
                              <Area type="monotone" name="Northern Railway" dataKey="Northern" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorNR)" animationDuration={1000} />
                              <Area type="monotone" name="Central Railway" dataKey="Central" stroke="#ec4899" strokeWidth={2} strokeDasharray="5 5" fillOpacity={0} animationDuration={1000} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Live Weather Impact Simulator */}
                      <div className="bg-[#0a0f1c] border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                          <div>
                             <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                                <CloudRain className="w-6 h-6 text-indigo-400" /> Weather Impact
                             </h2>
                             <p className="text-slate-400 mt-1 text-sm">AI adjusting inventory to weather patterns.</p>
                          </div>
                        </div>
                        <div className="space-y-4 flex-1">
                           <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl relative overflow-hidden">
                              <div className="absolute -right-4 -top-4 w-16 h-16 bg-rose-500/10 rounded-full blur-xl" />
                              <div className="flex justify-between items-center mb-2">
                                 <h4 className="text-white font-bold text-sm flex items-center gap-2"><ThermometerSun className="w-4 h-4 text-rose-400"/> New Delhi</h4>
                                 <span className="text-rose-400 text-xs font-bold">42°C (Heatwave)</span>
                              </div>
                              <p className="text-xs text-slate-400">AI shifted +30% Packaged Water and Cold Drinks to NR hubs.</p>
                           </div>
                           
                           <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl relative overflow-hidden">
                              <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-500/10 rounded-full blur-xl" />
                              <div className="flex justify-between items-center mb-2">
                                 <h4 className="text-white font-bold text-sm flex items-center gap-2"><CloudRain className="w-4 h-4 text-blue-400"/> Mumbai Central</h4>
                                 <span className="text-blue-400 text-xs font-bold">Heavy Rain</span>
                              </div>
                              <p className="text-xs text-slate-400">AI re-routed Hot Chai flasks & Snacks to incoming WR trains.</p>
                           </div>
                           
                           <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
                              <div className="flex justify-between items-center mb-2">
                                 <h4 className="text-white font-bold text-sm flex items-center gap-2">Chennai Central</h4>
                                 <span className="text-slate-400 text-xs font-bold">Clear (28°C)</span>
                              </div>
                              <p className="text-xs text-slate-400">Normal inventory distribution maintained.</p>
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: AI INVENTORY & AUTOMATIONS */}
                {activeTab === 'inventory' && (
                  <div className="space-y-8">
                    <div className="flex items-end justify-between">
                      <div>
                        <h1 className="text-4xl sm:text-5xl font-black text-white mb-2 tracking-tight">Interactive AI Automations</h1>
                        <p className="text-slate-400 text-lg">Predictive stock fulfillment requiring human approval.</p>
                      </div>
                      <div className="px-5 py-2.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-bold flex items-center gap-2">
                         <Zap className="w-4 h-4" /> Interactive Core is ONLINE
                      </div>
                    </div>

                    <div className="grid xl:grid-cols-2 gap-8">
                      {/* Interactive Terminal Log */}
                      <div className="bg-[#0a0f1c] border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                          <div>
                             <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2"><Sparkles className="w-6 h-6 text-indigo-400" /> Pending AI Actions</h2>
                             <p className="text-slate-400 mt-1 text-sm">Approve or reject automated recommendations.</p>
                          </div>
                        </div>
                        
                        <div className="flex-1 bg-black/50 border border-slate-800 rounded-2xl p-5 overflow-hidden relative shadow-inner">
                           <div className="absolute top-0 left-0 w-full h-10 bg-gradient-to-b from-black/50 to-transparent z-10 pointer-events-none" />
                           
                           <div className="space-y-3 font-mono text-xs h-[400px] overflow-y-auto scrollbar-hide pt-4">
                              <AnimatePresence>
                                 {aiLogs.map((log) => (
                                   <motion.div 
                                     key={log.id}
                                     initial={{ opacity: 0, x: -20 }}
                                     animate={{ opacity: 1, x: 0 }}
                                     exit={{ opacity: 0, scale: 0.95 }}
                                     className={`border p-3 rounded-xl flex items-center justify-between gap-3 transition-colors ${log.approved ? 'bg-emerald-950/30 border-emerald-500/20 text-emerald-200' : 'bg-indigo-950/30 border-indigo-500/20 text-indigo-200'}`}
                                   >
                                      <div>
                                        <div className="text-slate-500 font-bold shrink-0 mb-1">[{log.time}]</div>
                                        <div>
                                           {log.approved ? <span className="text-emerald-400 font-bold">[EXECUTED] </span> : <span className="text-amber-400 font-bold">[PENDING] </span>}
                                           {log.msg} <br/>
                                           <span className="text-slate-400 text-[10px]">TARGET: {log.train}</span>
                                        </div>
                                      </div>
                                      {!log.approved && (
                                        <button 
                                          onClick={() => approveAiAction(log.id)}
                                          className="shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all shadow-md"
                                        >
                                          Approve <Check className="w-4 h-4" />
                                        </button>
                                      )}
                                      {log.approved && (
                                        <div className="shrink-0 text-emerald-400 font-bold px-4 py-2 flex items-center gap-1">
                                          <CheckCircle2 className="w-5 h-5" /> Done
                                        </div>
                                      )}
                                   </motion.div>
                                 ))}
                              </AnimatePresence>
                              {aiLogs.length === 0 && (
                                 <div className="text-slate-600 italic text-center mt-10">Waiting for predictive model triggers...</div>
                              )}
                           </div>
                        </div>
                      </div>

                      {/* Stock Simulation Visualization */}
                      <div className="bg-[#0a0f1c] border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative h-fit sticky top-32">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
                        <div className="flex justify-between items-center mb-8 relative z-10">
                          <div>
                             <h2 className="text-2xl font-bold text-white tracking-tight">Global Inventory Health</h2>
                             <p className="text-slate-400 mt-1">Aggregated stock across 1,324 moving trains</p>
                          </div>
                          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-inner">
                             <Package className="w-6 h-6 text-emerald-400" />
                          </div>
                        </div>
                        
                        <div className="space-y-8 relative z-10">
                          {[
                            { name: 'Packaged Drinking Water (1L)', stock: 85, urgent: false },
                            { name: 'Veg Biryani Combos', stock: 25, urgent: true },
                            { name: 'Hot Chai/Coffee Flasks', stock: 40, urgent: false },
                            { name: 'Snack Packs (Haldirams)', stock: 95, urgent: false },
                            { name: 'Hygiene Kits (Soap/Tissues)', stock: 15, urgent: true }
                          ].map((item, i) => (
                            <div key={i} className="group cursor-pointer">
                              <div className="flex justify-between text-sm mb-3">
                                <span className="font-semibold text-white">{item.name}</span>
                                <span className={`font-bold px-2 py-0.5 rounded-md ${item.urgent ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-400'}`}>
                                  {item.stock}% Available
                                </span>
                              </div>
                              <div className="h-3 w-full bg-slate-900 border border-slate-800 rounded-full overflow-hidden shadow-inner relative">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${item.stock}%` }}
                                  transition={{ duration: 1.5, delay: i * 0.1, type: "spring" }}
                                  className={`h-full rounded-full relative overflow-hidden ${item.urgent ? 'bg-gradient-to-r from-rose-500 to-rose-400' : 'bg-gradient-to-r from-indigo-500 to-indigo-400'}`}
                                >
                                   <div className="absolute inset-0 bg-white/20 -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                                </motion.div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: LIVE TRAINS */}
                {activeTab === 'trains' && (
                  <div className="space-y-8 relative">
                    <div className="flex items-end justify-between">
                      <div>
                        <h1 className="text-4xl sm:text-5xl font-black text-white mb-2 tracking-tight">Interactive Radar</h1>
                        <p className="text-slate-400 text-lg">Click on any train row to view its exact live inventory.</p>
                      </div>
                    </div>

                    <div className="grid xl:grid-cols-3 gap-8">
                      {/* SVG Map Container */}
                      <div className="xl:col-span-1 bg-[#0a0f1c] border border-slate-800 rounded-[2.5rem] p-6 shadow-2xl relative flex flex-col justify-center items-center overflow-hidden">
                         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#0a0f1c] to-[#0a0f1c]"></div>
                         <h3 className="absolute top-6 left-6 text-white font-bold tracking-widest uppercase text-sm">GPS Tracking <span className="text-emerald-400 animate-pulse ml-2">● LIVE</span></h3>
                         
                         {/* Abstract Map of India outline */}
                         <div className="relative w-[80%] aspect-[3/4] mt-10">
                           <svg viewBox="0 0 100 120" className="w-full h-full opacity-30 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                             <path d="M40,5 L50,0 L60,10 L70,15 L80,30 L95,45 L90,60 L85,75 L70,95 L60,115 L50,120 L40,110 L30,90 L20,70 L5,60 L10,40 L15,30 L25,20 L30,10 Z" fill="none" stroke="#6366f1" strokeWidth="1" strokeDasharray="2 2" />
                             <path d="M40,5 L50,0 L60,10 L70,15 L80,30 L95,45 L90,60 L85,75 L70,95 L60,115 L50,120 L40,110 L30,90 L20,70 L5,60 L10,40 L15,30 L25,20 L30,10 Z" fill="#6366f1" fillOpacity="0.1" />
                           </svg>
                           
                           {/* Render Live Pulsing Train Coordinates */}
                           {liveTrains.map((train) => {
                             const x = ((train.lng - 68) / (97 - 68)) * 100;
                             const y = 120 - (((train.lat - 8) / (37 - 8)) * 120);
                             const isSelected = selectedTrain?.id === train.id;
                             
                             return (
                               <motion.div
                                 key={train.id}
                                 className={`absolute w-3 h-3 -ml-1.5 -mt-1.5 rounded-full cursor-pointer z-10 transition-transform ${isSelected ? 'scale-150 border-2 border-white' : ''}`}
                                 style={{ left: `${x}%`, top: `${y}%`, backgroundColor: train.inventoryHealth < 40 ? '#f43f5e' : '#10b981' }}
                                 animate={{ scale: isSelected ? 1.5 : [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                                 transition={{ duration: 2, repeat: Infinity }}
                                 onClick={() => setSelectedTrain(train)}
                               >
                                  <div className={`absolute w-8 h-8 -left-2.5 -top-2.5 rounded-full animate-ping opacity-50 ${train.inventoryHealth < 40 ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                               </motion.div>
                             )
                           })}
                         </div>
                      </div>

                      {/* Radar Table */}
                      <div className="xl:col-span-2 bg-[#0a0f1c] border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col">
                        <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex gap-4 overflow-x-auto scrollbar-hide shrink-0">
                           <button className="px-5 py-2 rounded-full bg-white text-slate-900 font-bold text-sm shadow-md shrink-0">All Trains ({liveTrains.length})</button>
                           <button className="px-5 py-2 rounded-full bg-slate-900 border border-slate-700 text-slate-400 font-bold text-sm hover:text-white transition-colors shrink-0">Critical Inventory (3)</button>
                        </div>
                        
                        <div className="overflow-x-auto flex-1">
                          <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                              <tr className="bg-slate-950 border-b border-slate-800 text-xs font-black text-slate-500 uppercase tracking-widest">
                                <th className="px-6 py-4 w-[30%]">Train Details</th>
                                <th className="px-6 py-4 w-[25%]">Journey Progress</th>
                                <th className="px-6 py-4 w-[20%]">Health</th>
                                <th className="px-6 py-4 w-[25%]">Next Hub</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                              {liveTrains.map((train, i) => (
                                <motion.tr 
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: i * 0.05 }}
                                  key={train.id} 
                                  onClick={() => setSelectedTrain(train)}
                                  className={`transition-colors group cursor-pointer ${selectedTrain?.id === train.id ? 'bg-indigo-900/20' : 'hover:bg-slate-800/20'}`}
                                >
                                  <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden shadow-inner ${selectedTrain?.id === train.id ? 'bg-indigo-600 border-indigo-500' : 'bg-slate-900 border border-slate-700'}`}>
                                        <Train className={`w-5 h-5 ${selectedTrain?.id === train.id ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'} relative z-10`} />
                                      </div>
                                      <div>
                                        <div className="text-sm font-bold text-white mb-0.5 flex items-center gap-2">
                                           {train.name} 
                                           <span className="text-[10px] bg-slate-800 border border-slate-700 text-slate-400 px-1.5 py-0.5 rounded font-mono tracking-wider">{train.id}</span>
                                        </div>
                                        <div className="text-[11px] font-medium text-slate-500">
                                           {train.storesOnboard} Kiosks
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-6 py-5">
                                     <div className="mb-1.5 flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                        <span>{train.route.split('→')[0].trim()}</span>
                                        <span className="text-indigo-400 font-mono">{train.speed} km/h</span>
                                        <span>{train.route.split('→')[1].trim()}</span>
                                     </div>
                                     <div className="w-full bg-slate-900 border border-slate-800 rounded-full h-1.5 relative overflow-hidden">
                                        <motion.div 
                                          className="absolute top-0 left-0 h-full bg-indigo-500 shadow-[0_0_10px_#6366f1]" 
                                          animate={{ width: `${train.progress}%` }} 
                                          transition={{ type: "tween" }} 
                                        />
                                     </div>
                                  </td>
                                  <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                      <div className="w-full bg-slate-900 rounded-full h-2 max-w-[80px] shadow-inner">
                                        <div className={`h-2 rounded-full transition-all duration-1000 ${train.inventoryHealth < 40 ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]' : train.inventoryHealth < 70 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${train.inventoryHealth}%` }} />
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-6 py-5">
                                    <div className="text-xs font-bold text-indigo-400 flex items-center gap-1.5 mb-0.5">
                                      <MapPin className="w-3.5 h-3.5" /> {train.nextStation}
                                    </div>
                                    <div className="text-[10px] text-slate-500 font-mono">ETA: {train.eta}</div>
                                  </td>
                                </motion.tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Train Side Panel */}
                    <AnimatePresence>
                       {selectedTrain && (
                          <motion.div 
                             initial={{ opacity: 0, x: 300 }}
                             animate={{ opacity: 1, x: 0 }}
                             exit={{ opacity: 0, x: 300 }}
                             className="fixed top-24 right-0 bottom-0 w-80 bg-slate-900/95 backdrop-blur-2xl border-l border-slate-800 shadow-2xl z-40 flex flex-col"
                          >
                             <div className="p-6 border-b border-slate-800 flex justify-between items-start bg-slate-950/50">
                                <div>
                                   <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live Inspecting
                                   </div>
                                   <h3 className="text-xl font-black text-white">{selectedTrain.name}</h3>
                                   <p className="text-sm font-mono text-slate-500">{selectedTrain.id} • {selectedTrain.zone}</p>
                                </div>
                                <button onClick={() => setSelectedTrain(null)} className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                                  <X className="w-4 h-4 text-white" />
                                </button>
                             </div>
                             
                             <div className="p-6 flex-1 overflow-y-auto">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Current Inventory Levels</h4>
                                <div className="space-y-4">
                                   {selectedTrain.inventory.map((item: any, i: number) => (
                                     <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                                        <div className="flex justify-between text-sm mb-2 font-bold">
                                           <span className="text-white">{item.name}</span>
                                           <span className={item.qty < 20 ? 'text-rose-400' : 'text-emerald-400'}>{item.qty} units</span>
                                        </div>
                                        <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                                          <div className={`h-full ${item.qty < 20 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{width: `${(item.qty/150)*100}%`}} />
                                        </div>
                                        {item.qty < 20 && (
                                           <button className="w-full mt-3 py-2 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-lg text-xs font-bold hover:bg-indigo-600 hover:text-white transition-colors">
                                              Quick Restock at {selectedTrain.nextStation}
                                           </button>
                                        )}
                                     </div>
                                   ))}
                                </div>
                             </div>
                          </motion.div>
                       )}
                    </AnimatePresence>
                  </div>
                )}

                {/* TAB 4: VENDOR STAFF ROSTER */}
                {activeTab === 'staff' && (
                  <div className="space-y-8">
                    <div className="flex items-end justify-between">
                      <div>
                        <h1 className="text-4xl sm:text-5xl font-black text-white mb-2 tracking-tight">Vendor & Staff Roster</h1>
                        <p className="text-slate-400 text-lg">Manage and monitor live delivery staff across the railway network.</p>
                      </div>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-colors shadow-md">
                          + Add Vendor
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#0a0f1c] border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
                      <div className="p-6 border-b border-slate-800 bg-slate-900/50">
                         <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                            <Users className="w-5 h-5 text-indigo-400" /> Active Staff Roster
                         </h2>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                          <thead>
                            <tr className="bg-slate-950 border-b border-slate-800 text-xs font-black text-slate-500 uppercase tracking-widest">
                              <th className="px-8 py-5 w-[30%]">Staff Details</th>
                              <th className="px-8 py-5 w-[25%]">Current Location</th>
                              <th className="px-8 py-5 w-[20%]">Status</th>
                              <th className="px-8 py-5 w-[25%]">Performance</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/50">
                            {mockStaffData.map((staff, i) => (
                              <motion.tr 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                key={staff.id} 
                                className="hover:bg-slate-800/20 transition-colors group cursor-pointer"
                              >
                                <td className="px-8 py-6">
                                  <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center border border-slate-600">
                                      <UserCircle className="w-6 h-6 text-slate-300" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-bold text-white mb-0.5">{staff.name}</div>
                                      <div className="text-[10px] font-mono text-slate-500">{staff.id}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-8 py-6">
                                  <div className="text-sm font-bold text-white flex items-center gap-2">
                                     <MapPin className="w-4 h-4 text-indigo-400" /> {staff.location}
                                  </div>
                                </td>
                                <td className="px-8 py-6">
                                  <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wide border ${
                                    staff.status === 'Active Shift' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                                    staff.status === 'Onboard' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 
                                    'bg-slate-800 text-slate-400 border-slate-700'
                                  }`}>
                                    {staff.status}
                                  </span>
                                </td>
                                <td className="px-8 py-6">
                                  <div className="text-sm font-bold text-white">{staff.deliveries} Deliveries</div>
                                  <div className="text-xs text-amber-400 flex items-center gap-1">★ {staff.rating} / 5.0</div>
                                </td>
                              </motion.tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 5: FINANCIALS */}
                {activeTab === 'financials' && (
                  <div className="space-y-8">
                    <div className="flex items-end justify-between">
                      <div>
                        <h1 className="text-4xl sm:text-5xl font-black text-white mb-2 tracking-tight">Financial Overview</h1>
                        <p className="text-slate-400 text-lg">Granular breakdown of revenue, margins, and operational savings generated by AI.</p>
                      </div>
                    </div>

                    {/* Financial Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <StatCard title="Gross Merchandise Value (GMV)" value={formatCurrency(totalRevenue)} isPositive={true} icon={IndianRupee} trend="Total sales across network" delay={0.1} glowColor="#8b5cf6" />
                      <StatCard title="Estimated Net Profit (20%)" value={formatCurrency(totalRevenue * 0.20)} isPositive={true} icon={TrendingUp} trend="After vendor & op costs" delay={0.2} glowColor="#10b981" />
                      <StatCard title="Total AI Savings" value={formatCurrency(aiSavings)} isPositive={true} icon={ShieldCheck} trend="Prevented waste & stockouts" delay={0.3} glowColor="#3b82f6" />
                    </div>

                    <div className="bg-[#0a0f1c] border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group flex flex-col">
                      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-emerald-500/10 transition-colors duration-700" />
                      <div className="flex justify-between items-center mb-8 relative z-10">
                        <div>
                          <h2 className="text-2xl font-bold text-white tracking-tight">Zonal Financial Distribution</h2>
                          <p className="text-slate-400 mt-1">Comparing Gross Revenue vs Net Profit across all 5 zones.</p>
                        </div>
                      </div>
                      <div className="flex-1 min-h-[400px] w-full relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={financialBreakdownData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}L`} />
                            <RechartsTooltip 
                              cursor={{fill: '#1e293b', opacity: 0.4}}
                              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '16px', color: '#f8fafc', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)' }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }}/>
                            <Bar dataKey="gmv" name="Gross Revenue (Lakhs)" fill="#3b82f6" radius={[4, 4, 0, 0]} animationDuration={1500} />
                            <Bar dataKey="profit" name="Net Profit (Lakhs)" fill="#10b981" radius={[4, 4, 0, 0]} animationDuration={1500} />
                            <Bar dataKey="costs" name="Operating Costs (Lakhs)" fill="#f43f5e" radius={[4, 4, 0, 0]} animationDuration={1500} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Autonomous Action Live Popup Overlay */}
      <AnimatePresence>
         {livePopup && (
            <motion.div 
               initial={{ opacity: 0, y: 50, scale: 0.9 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, y: 50, scale: 0.9 }}
               className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-xl border border-indigo-500/30 rounded-2xl p-4 shadow-[0_20px_50px_rgba(99,102,241,0.3)] flex items-center gap-4 min-w-[400px]"
            >
               <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/50">
                  <BrainCircuit className="w-6 h-6 text-indigo-400" />
               </div>
               <div>
                  <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Action Pending Approval
                  </div>
                  <div className="text-sm font-bold text-white">{livePopup.msg}</div>
               </div>
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}
