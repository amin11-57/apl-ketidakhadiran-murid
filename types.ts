
export enum AbsenceType {
  SAKIT = 'Sakit',
  IZIN = 'Izin',
  ALFA = 'Tanpa Keterangan'
}

export interface AbsenceRecord {
  id: string;
  studentName: string;
  className: string;
  type: AbsenceType;
  reason: string;
  date: string;
  evidenceUrl?: string;
}

export interface Student {
  name: string;
  class: string;
}
