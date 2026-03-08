
export type UserRole = 'SUPER_ADMIN' | 'GURU';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  isOwner?: boolean;
  category?: 'GURU_KELAS' | 'GURU_PAI' | 'GURU_PJOK';
  classId?: string;
  photoUrl?: string;
  nip?: string;
  email?: string;
  password?: string;
}

export interface TeacherProfile {
  userId: string;
  nip?: string;
  nik?: string;
  nuptk?: string;
  npwp?: string;
  partnerName: string;
  partnerNik: string;
  partnerEducation: string;
  files: {
    sk?: string;
    skp?: string;
    ijazah?: string;
    sertifikasi?: string;
    ktp?: string;
    kk?: string;
    akte?: string;
    suratNikah?: string;
    nipScan?: string;
    nikScan?: string;
    nuptkScan?: string;
    npwpScan?: string;
    sertifikatPelatihan: string[];
  };
}

export interface Student {
  id: string;
  name: string;
  pob: string;
  dob: string;
  address: string;
  nik: string;
  motherName: string;
  fatherName: string;
  fatherJob: string;
  motherJob: string;
  phone: string;
  income: string;
  siblingsCount: string;
  childOrder: string;
  isPkhRecipient: boolean;
  acceptedClass: string;
  entryYear: string;
  photoUrl?: string;
  kkScanUrl?: string;
  akteScanUrl?: string;
  isPpdb?: boolean;
}

export interface PresenceLog {
  id: string;
  teacherName: string;
  timestamp: Date;
}

export interface Mail {
  id: string;
  type: 'IN' | 'OUT';
  number: string;
  subject: string;
  destinationOrSource: string;
  signatory: string;
  fileUrl?: string;
  date: string;
}

export interface GradeRecord {
  studentId: string;
  subject: string;
  score: number;
}
