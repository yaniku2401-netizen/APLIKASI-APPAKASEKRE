
import React from 'react';
import { User } from './types';

export const SCHOOL_NAME = "SD INPRES PANGKABINANGA KAB. GOWA";
export const APP_NAME = "Appakase're (PEMERSATU)";
export const DESIGNER_NAME = "Suriyani Supriadi (ibook yani)";
export const PRINCIPAL_NAME = "Bapak ASDAR, S.Pd";

export const ABOUT_TEXT = "Appakase're (PEMERSATU) hadir sebagai solusi digital terintegrasi untuk SD Inpres Pangkabinanga. Dirancang oleh Suriyani Supriadi (ibook yani) untuk menyatukan administrasi guru, siswa, dan persuratan dalam satu sistem yang efisien demi kemajuan pendidikan di Kabupaten Gowa.";

export const MOCK_TEACHERS: User[] = [
  // Principal
  { id: 'admin-0', name: 'Asdar, S.Pd', role: 'SUPER_ADMIN', isOwner: false, nip: '197501012000011001', email: 'asdar@pangkabinanga.sch.id', password: 'asdar_principal_75' },
  
  // Owner / Main Admin / Grade Teacher
  { id: 'admin-1', name: 'Suriyani Supriadi, M.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 5/Bendahara', isOwner: true, nip: '198505052010012001', email: 'yani@pangkabinanga.sch.id', password: 'admin_yani_85' },
  
  // Grade Teachers (Guru Kelas)
  { id: 't-1', name: 'Hj. ST.HASNIAH, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 2', nip: '10001', email: 'hasniah@pangkabinanga.sch.id', password: 'hasniah_k2_99' },
  { id: 't-2', name: 'HJ. ANDI FATMAWATI, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 3', nip: '10002', email: 'fatma@pangkabinanga.sch.id', password: 'fatma_k3_88' },
  { id: 't-3', name: 'ASRIANI, M.M', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 1', nip: '10003', email: 'asriani@pangkabinanga.sch.id', password: 'asriani_k1_77' },
  { id: 't-4', name: 'WAHYU AYU NINGSIH TANGAHU, M.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 6', nip: '10004', email: 'wahyu@pangkabinanga.sch.id', password: 'wahyu_k6_66' },
  { id: 't-5', name: 'HERLINA, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 4', nip: '10005', email: 'herlina@pangkabinanga.sch.id', password: 'herlina_k4_55' },
  { id: 't-6', name: 'ROSDIANA, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 1', nip: '10006', email: 'rosdiana@pangkabinanga.sch.id', password: 'rosdiana_k1_44' },
  { id: 't-7', name: 'VADIA, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 6', nip: '10007', email: 'vadia@pangkabinanga.sch.id', password: 'vadia_k6_33' },
  { id: 't-8', name: 'SRI SYANTI SURYATI, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 3', nip: '10008', email: 'sri@pangkabinanga.sch.id', password: 'sri_k3_22' },
  { id: 't-9', name: 'ST.MARYAM NINGSIH, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 4', nip: '10009', email: 'maryam@pangkabinanga.sch.id', password: 'maryam_k4_11' },
  { id: 't-10', name: 'ST. RISNAWATI, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 5', nip: '10010', email: 'risna@pangkabinanga.sch.id', password: 'risna_k5_00' },
  { id: 't-11', name: 'KAMRIANI SYAM, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 3/Operator', nip: '10011', email: 'kamriani@pangkabinanga.sch.id', password: 'kamriani_ops_3' },
  { id: 't-12', name: 'ALMAIRA, S.Pd', role: 'GURU', category: 'GURU_KELAS', classId: 'Kelas 2', nip: '10012', email: 'almaira@pangkabinanga.sch.id', password: 'almaira_k2_01' },
  
  // Islamic Education (Guru PAI)
  { id: 'pai-1', name: 'RAHMATIAH, S.Ag', role: 'GURU', category: 'GURU_PAI', classId: 'Kelas 1, 2, 3', nip: '20001', email: 'rahmatiah@pangkabinanga.sch.id', password: 'rahmat_pai_1' },
  { id: 'pai-2', name: 'MURNI, S.Pd.I', role: 'GURU', category: 'GURU_PAI', classId: 'Kelas 2, 3, 4', nip: '20002', email: 'murni@pangkabinanga.sch.id', password: 'murni_pai_2' },
  { id: 'pai-3', name: 'LILI SURYATI, S.Pd.I', role: 'GURU', category: 'GURU_PAI', classId: 'Kelas 4, 5, 6', nip: '20003', email: 'lili@pangkabinanga.sch.id', password: 'lili_pai_3' },
  
  // PJOK
  { id: 'pjok-1', name: 'ZULFIANTI, S.Or', role: 'GURU', category: 'GURU_PJOK', classId: 'Kelas 4, 5, 6', nip: '30001', email: 'zulfianti@pangkabinanga.sch.id', password: 'zulfi_pjok_1' },
  { id: 'pjok-2', name: 'SURYANI, S.Pd', role: 'GURU', category: 'GURU_PJOK', classId: 'Kelas 1, 2, 3', nip: '30002', email: 'suryani@pangkabinanga.sch.id', password: 'suryani_pjok_2' },
];
