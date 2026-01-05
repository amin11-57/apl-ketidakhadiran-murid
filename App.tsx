
import React, { useState, useEffect } from 'react';
import { AbsenceForm } from './components/AbsenceForm';
import { RecapView } from './components/RecapView';
import { AbsenceRecord } from './types';
import { ClipboardList, FilePlus, School } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'form' | 'recap'>('form');
  const [records, setRecords] = useState<AbsenceRecord[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('absences_sdn_bangsal');
    if (saved) {
      setRecords(JSON.parse(saved));
    }
  }, []);

  const handleAddRecord = (record: AbsenceRecord) => {
    const newRecords = [record, ...records];
    setRecords(newRecords);
    localStorage.setItem('absences_sdn_bangsal', JSON.stringify(newRecords));
    setView('recap');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-blue-700 to-yellow-400 font-sans pb-12 transition-all duration-500">
      <header className="flex flex-col items-center pt-10 pb-6 text-white text-center">
        {/* Atas Sendiri: Logo SDN Bangsal Baru */}
        <div className="bg-white p-1 rounded-2xl shadow-2xl mb-4 border-4 border-white transform hover:scale-105 transition-transform overflow-hidden">
          <img 
            src="https://raw.githubusercontent.com/username/repo/main/logo.png" 
            onError={(e) => {
              // Placeholder image if the raw link above is not ready, 
              // but in the actual build this would point to the user's uploaded asset.
              e.currentTarget.src = "https://i.ibb.co/XfXkYvR/sdn-bangsal-logo.png"; // Example hosted version of the provided logo
            }}
            alt="Logo SDN Bangsal" 
            className="w-24 h-24 object-contain"
          />
        </div>
        {/* Bawahnya tulisan judul aplikasi */}
        <h1 className="text-xl md:text-2xl lg:text-3xl font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] px-4 uppercase tracking-tight leading-tight">
          Aplikasi Ketidakhadiran Murid <br/> 
          <span className="text-yellow-300">SDN Bangsal</span>
        </h1>
        <div className="mt-3 h-1 w-16 bg-white rounded-full opacity-40"></div>
      </header>

      <main className="max-w-xl mx-auto px-4">
        {/* Navigation Tabs */}
        <div className="flex bg-black/20 backdrop-blur-lg rounded-2xl p-1.5 mb-8 gap-2 border border-white/20 shadow-xl">
          <button
            onClick={() => setView('form')}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all text-sm ${
              view === 'form' 
              ? 'bg-white text-blue-900 shadow-lg' 
              : 'text-white hover:bg-white/10'
            }`}
          >
            <FilePlus size={18} />
            Formulir
          </button>
          <button
            onClick={() => setView('recap')}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all text-sm ${
              view === 'recap' 
              ? 'bg-white text-blue-900 shadow-lg' 
              : 'text-white hover:bg-white/10'
            }`}
          >
            <ClipboardList size={18} />
            Rekap Data
          </button>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {view === 'form' ? (
            <AbsenceForm onSubmit={handleAddRecord} />
          ) : (
            <RecapView records={records} />
          )}
        </div>
      </main>

      <footer className="mt-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/10 backdrop-blur-sm rounded-full text-white/80 text-[10px] font-medium border border-white/10">
          <School size={12} />
          <span>SDN Bangsal • Mojokerto • {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
