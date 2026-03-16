import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Leads from './components/Leads';
import Enquiries from './components/Enquiries';
import Admissions from './components/Admissions';
import Batches from './components/Batches';
import Fees from './components/Fees';
import Attendance from './components/Attendance';
import ProgressReports from './components/ProgressReports';
import TestPortal from './components/TestPortal';
import StudentHistory from './components/StudentHistory';
import AutomationCenter from './components/AutomationCenter';
import CallingStats from './components/CallingStats';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard />;
      case 'leads': return <Leads />;
      case 'enquiries': return <Enquiries />;
      case 'admissions': return <Admissions />;
      case 'batches': return <Batches />;
      case 'fees': return <Fees />;
      case 'attendance': return <Attendance />;
      case 'progress': return <ProgressReports />;
      case 'tests': return <TestPortal />;
      case 'history': return <StudentHistory />;
      case 'automation': return <AutomationCenter />;
      case 'calls': return <CallingStats />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <Header title={activeView} />
        
        <div className="p-8 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
