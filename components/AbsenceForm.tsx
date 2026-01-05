
import React, { useState, useRef } from 'react';
import { Camera, Upload, Send, Search, User, FileText, X, School } from 'lucide-react';
import { STUDENTS, CLASSES } from '../constants';
import { AbsenceType, AbsenceRecord } from '../types';

interface AbsenceFormProps {
  onSubmit: (record: AbsenceRecord) => void;
}

export const AbsenceForm: React.FC<AbsenceFormProps> = ({ onSubmit }) => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [type, setType] = useState<AbsenceType>(AbsenceType.SAKIT);
  const [reason, setReason] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  
  // Memisahkan ref untuk kamera dan upload file
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredStudents = STUDENTS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass) {
      alert("Harap pilih kelas terlebih dahulu.");
      return;
    }
    if (!selectedStudent || !reason) {
      alert("Harap lengkapi nama dan alasan ketidakhadiran.");
      return;
    }

    const newRecord: AbsenceRecord = {
      id: Date.now().toString(),
      studentName: selectedStudent,
      className: selectedClass,
      type,
      reason,
      date: new Date().toISOString(),
      evidenceUrl: image || undefined
    };

    onSubmit(newRecord);
    // Reset form
    setSelectedStudent('');
    setReason('');
    setImage(null);
    setSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-10 space-y-8 border border-white/40">
      
      {/* 1. Tombol Pilih Kelas */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-blue-800 border-b border-blue-100 pb-2">
          <School className="w-5 h-5" />
          <h2 className="text-lg font-bold uppercase tracking-wide">Pilih Kelas</h2>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {CLASSES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedClass(c)}
              className={`py-3 rounded-xl text-xs font-black transition-all transform active:scale-90 border-2 ${
                selectedClass === c 
                ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                : 'bg-white border-gray-100 text-gray-500 hover:border-blue-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* 2. Tombol Pilih Nama */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-blue-800 border-b border-blue-100 pb-2">
          <User className="w-5 h-5" />
          <h2 className="text-lg font-bold uppercase tracking-wide">Pilih Nama Murid</h2>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Cari nama murid..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-inner"
          />
        </div>
        
        <div className="max-h-52 overflow-y-auto border border-gray-100 rounded-2xl divide-y divide-gray-50 bg-gray-50 shadow-inner">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => {
                  setSelectedStudent(s.name);
                  setSearch(s.name);
                }}
                className={`w-full text-left px-4 py-3.5 hover:bg-blue-50 transition-all flex items-center justify-between group ${
                  selectedStudent === s.name ? 'bg-blue-600 text-white font-bold' : 'text-gray-700'
                }`}
              >
                <span className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${selectedStudent === s.name ? 'bg-white/20' : 'bg-blue-100 text-blue-600'}`}>
                    {s.name.charAt(0)}
                  </div>
                  {s.name}
                </span>
              </button>
            ))
          ) : (
            <div className="p-8 text-center text-gray-400 italic text-sm">Data murid tidak ditemukan...</div>
          )}
        </div>
      </section>

      {/* 3. Jenis Ketidakhadiran */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-blue-800 border-b border-blue-100 pb-2">
          <FileText className="w-5 h-5" />
          <h2 className="text-lg font-bold uppercase tracking-wide">Jenis Ketidakhadiran</h2>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {Object.values(AbsenceType).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`py-3.5 px-1 rounded-2xl text-[10px] font-black uppercase tracking-tighter transition-all transform active:scale-95 border-2 ${
                type === t 
                ? 'bg-blue-600 border-blue-600 text-white shadow-lg ring-4 ring-blue-100' 
                : 'bg-white border-gray-100 text-gray-400 hover:border-blue-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* 4. Alasan */}
      <section className="space-y-3">
        <label className="text-xs font-black text-blue-900 uppercase tracking-widest block">Alasan Ketidakhadiran</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Isikan alasan..."
          className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-inner min-h-[80px]"
        ></textarea>
      </section>

      {/* 5. Bukti Dukung */}
      <section className="space-y-4">
        <label className="text-xs font-black text-blue-900 uppercase tracking-widest block">Bukti Dukung (Foto)</label>
        {image ? (
          <div className="relative group rounded-3xl overflow-hidden border-4 border-white shadow-xl aspect-video bg-black">
            <img src={image} alt="Bukti" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => setImage(null)}
              className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded-full shadow-2xl hover:bg-red-700 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:border-blue-400 hover:bg-blue-50 transition-all gap-2 group"
            >
              <Camera size={20} className="group-hover:scale-110 transition-transform" />
              <span className="text-[9px] font-bold uppercase">Ambil Kamera</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:border-blue-400 hover:bg-blue-50 transition-all gap-2 group"
            >
              <Upload size={20} className="group-hover:scale-110 transition-transform" />
              <span className="text-[9px] font-bold uppercase">Upload Foto</span>
            </button>
          </div>
        )}
        
        {/* Input Tersembunyi untuk Kamera (Capture) */}
        <input
          type="file"
          ref={cameraInputRef}
          onChange={handleFileChange}
          accept="image/*"
          capture="environment"
          className="hidden"
        />
        
        {/* Input Tersembunyi untuk Upload File (Galeri) */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </section>

      <button
        type="submit"
        disabled={!selectedStudent || !selectedClass || !reason}
        className="w-full bg-gradient-to-r from-blue-700 to-blue-500 text-white py-5 rounded-3xl font-black text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-30 disabled:pointer-events-none uppercase tracking-wider"
      >
        <Send size={20} />
        Kirim Keterangan
      </button>
    </form>
  );
};
