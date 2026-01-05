
import React, { useState } from 'react';
import { Download, Filter, Calendar, Users, Eye } from 'lucide-react';
import { AbsenceRecord, AbsenceType } from '../types';
import { CLASSES, MONTHS } from '../constants';
import * as XLSX from 'xlsx';

interface RecapViewProps {
  records: AbsenceRecord[];
}

export const RecapView: React.FC<RecapViewProps> = ({ records }) => {
  const [filterClass, setFilterClass] = useState('');
  const [filterMonth, setFilterMonth] = useState<number | ''>('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const filteredRecords = records.filter(r => {
    const date = new Date(r.date);
    const classMatch = !filterClass || r.className === filterClass;
    const monthMatch = filterMonth === '' || date.getMonth() === Number(filterMonth);
    return classMatch && monthMatch;
  });

  const downloadExcel = () => {
    const data = filteredRecords.map(r => ({
      Tanggal: new Date(r.date).toLocaleDateString('id-ID'),
      Nama: r.studentName,
      Kelas: r.className,
      Tipe: r.type,
      Alasan: r.reason
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Rekap Ketidakhadiran");
    
    const fileName = `Rekap_${filterClass || 'Semua'}_${filterMonth !== '' ? MONTHS[Number(filterMonth)] : 'Semua Bulan'}.xlsx`;
    XLSX.writeFile(wb, fileName);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
              <Users size={12} /> Filter Kelas
            </label>
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Semua Kelas</option>
              {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
              <Calendar size={12} /> Filter Bulan
            </label>
            <select
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Semua Bulan</option>
              {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={downloadExcel}
              className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow-md flex items-center justify-center gap-2 transition-all"
            >
              <Download size={18} />
              Excel
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
              <tr>
                <th className="px-4 py-3">Tgl</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Kelas</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Bukti</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-blue-50 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap text-gray-500">
                      {new Date(r.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })}
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-800">{r.studentName}</td>
                    <td className="px-4 py-3 text-gray-600">{r.className}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase ${
                        r.type === AbsenceType.SAKIT ? 'bg-orange-100 text-orange-700' :
                        r.type === AbsenceType.IZIN ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {r.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {r.evidenceUrl ? (
                        <button 
                          onClick={() => setPreviewImage(r.evidenceUrl || null)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <Eye size={18} />
                        </button>
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400 italic">Data tidak ditemukan</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Image Modal Preview */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl">
            <img src={previewImage} alt="Bukti" className="w-full h-auto max-h-[80vh] object-contain bg-black" />
            <div className="p-4 text-center border-t">
              <button 
                className="bg-red-500 text-white font-bold py-2 px-8 rounded-full hover:bg-red-600 shadow-lg"
                onClick={() => setPreviewImage(null)}
              >
                Tutup Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
