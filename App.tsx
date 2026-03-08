
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  UserCircle, 
  QrCode, 
  Users, 
  Mail as MailIcon, 
  GraduationCap, 
  Info, 
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
  Plus,
  Lock,
  Upload,
  FileText,
  Calendar,
  Send,
  Trash2,
  ExternalLink,
  Award,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Briefcase,
  Image as ImageIcon,
  Inbox,
  Download,
  Settings,
  Eye,
  EyeOff,
  UserCheck,
  FileSearch,
  CheckCircle2,
  Save,
  UserPlus,
  LogIn,
  KeyRound,
  Mail as EmailIcon,
  Phone,
  Wallet,
  Users2,
  FileBadge,
  CheckCircle,
  FileDigit,
  ShieldAlert,
  UserMinus,
  IdCard,
  CreditCard,
  Fingerprint
} from 'lucide-react';
import { 
  User, 
  UserRole, 
  Student, 
  Mail, 
  PresenceLog, 
  TeacherProfile 
} from './types';
import { 
  APP_NAME, 
  SCHOOL_NAME, 
  DESIGNER_NAME, 
  PRINCIPAL_NAME, 
  ABOUT_TEXT,
  MOCK_TEACHERS 
} from './constants';

// --- Components ---

const SidebarItem: React.FC<{ 
  icon: React.ElementType, 
  label: string, 
  active: boolean, 
  restricted?: boolean,
  onClick: () => void 
}> = ({ icon: Icon, label, active, restricted, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 translate-x-1' 
        : 'text-blue-800 hover:bg-blue-50 hover:text-blue-700'
    }`}
  >
    <div className="flex items-center space-x-3">
      <Icon size={20} className={active ? 'text-white' : 'text-blue-500'} />
      <span className="font-semibold text-sm">{label}</span>
    </div>
    {restricted && <ShieldCheck size={14} className={active ? 'text-blue-200' : 'text-amber-500'} />}
  </button>
);

const Header: React.FC<{ user: User | null; onLogout: () => void; onToggleSidebar: () => void }> = ({ user, onLogout, onToggleSidebar }) => (
  <header className="bg-white/40 backdrop-blur-xl border-b border-white/20 sticky top-0 z-30 px-6 py-3 flex items-center justify-between shadow-sm">
    <div className="flex items-center space-x-4">
      <button onClick={onToggleSidebar} className="lg:hidden p-2 text-blue-600 hover:bg-white/50 rounded-xl">
        <Menu size={24} />
      </button>
      <div className="hidden sm:block">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-blue-600/60 uppercase tracking-widest">Sistem Aktif</span>
        </div>
      </div>
    </div>
    
    <div className="flex items-center space-x-6">
      <div className="flex flex-col items-end text-right">
        <div className="text-sm font-black text-blue-950 flex items-center gap-1.5">
          {user?.name}
          {user?.isOwner && (
            <div className="bg-amber-100 p-0.5 rounded shadow-sm">
              <ShieldCheck size={14} className="text-amber-600" />
            </div>
          )}
        </div>
        <div className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">
          {user?.isOwner ? 'Administrator Utama' : user?.role === 'SUPER_ADMIN' ? 'Kepala Sekolah' : 'Pendidik'}
        </div>
      </div>
      <div className="h-8 w-px bg-blue-100 mx-2"></div>
      <button onClick={onLogout} className="group p-2 text-blue-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
        <LogOut size={20} className="group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  </header>
);

const Footer: React.FC = () => (
  <footer className="bg-white/20 backdrop-blur-md border-t border-white/20 py-8 px-6 mt-auto">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="text-center md:text-left">
        <p className="text-sm font-black text-blue-900 tracking-tighter uppercase">{APP_NAME}</p>
        <p className="text-xs text-blue-600/70 font-medium">{SCHOOL_NAME}</p>
      </div>
      <div className="text-center md:text-right">
        <p className="text-xs text-blue-400 mb-1 font-bold uppercase tracking-widest italic">Digitalized for Gowa Regency</p>
        <p className="text-xs text-blue-700 font-black">Design by {DESIGNER_NAME}</p>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const DashboardHome: React.FC<{ user: User; onNavigate: (id: string) => void }> = ({ user, onNavigate }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
      <section className="relative overflow-hidden rounded-[2.5rem] bg-blue-950 shadow-2xl min-h-[320px] flex items-center p-8 md:p-12">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/30 to-transparent pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-blue-500/30 backdrop-blur-sm">
            Portal Digital SD Inpres Pangkabinanga
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            Membangun Masa Depan <span className="text-blue-400">Pendidikan</span> Berkualitas.
          </h2>
          <p className="text-lg text-blue-100/70 mb-8 font-medium leading-relaxed">
            Selamat datang di <span className="text-white font-bold">{APP_NAME}</span>. 
            Platform administrasi terintegrasi untuk mewujudkan transparansi dan efisiensi pendidikan di Kab. Gowa.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('presence')}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
            >
              <QrCode size={18} />
              Presensi Sekarang
            </button>
            <button 
              onClick={() => onNavigate('info')}
              className="px-6 py-3 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-all active:scale-95"
            >
              Tentang Aplikasi
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Tenaga Pendidik', value: '19 Orang', sub: 'Aktif Terdaftar', icon: Users, color: 'text-blue-600', bg: 'bg-white/80' },
          { label: 'Peserta Didik', value: '415 Siswa', sub: 'T.P 2026/2027', icon: GraduationCap, color: 'text-sky-600', bg: 'bg-white/80' },
          { label: 'Arsip Persuratan', value: '0 File', sub: 'Menunggu Input', icon: MailIcon, color: 'text-indigo-600', bg: 'bg-white/80' },
          { label: 'Tingkat Kehadiran', value: '98.2%', sub: 'Rata-rata Bulanan', icon: Award, color: 'text-cyan-600', bg: 'bg-white/80' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} backdrop-blur-md p-6 rounded-[2rem] border border-white shadow-xl shadow-blue-900/5 group hover:shadow-blue-900/10 hover:-translate-y-1 transition-all duration-300`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl bg-white shadow-sm ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Live Report</span>
            </div>
            <p className="text-xs text-blue-800/50 font-bold uppercase tracking-tighter mb-1">{stat.label}</p>
            <p className="text-2xl font-black text-blue-950">{stat.value}</p>
            <p className="text-[10px] text-blue-600/40 font-medium mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProfilePage: React.FC<{ user: User }> = ({ user }) => {
  const [formData, setFormData] = useState<TeacherProfile>({
    userId: user.id,
    nip: user.nip || '',
    nik: '',
    nuptk: '',
    npwp: '',
    partnerName: '',
    partnerNik: '',
    partnerEducation: '',
    files: { sertifikatPelatihan: [] }
  });

  // Sinkronisasi NIP jika berubah dari Admin
  useEffect(() => {
    setFormData(prev => ({ ...prev, nip: user.nip || '' }));
  }, [user.nip]);

  const profileDocuments = [
    { label: 'Scan NIP', field: 'nipScan' },
    { label: 'Scan NIK', field: 'nikScan' },
    { label: 'Scan NUPTK', field: 'nuptkScan' },
    { label: 'Scan NPWP', field: 'npwpScan' },
    { label: 'SK Terbaru', field: 'sk' },
    { label: 'SKP Terbaru', field: 'skp' },
    { label: 'Ijazah', field: 'ijazah' },
    { label: 'Sertifikasi', field: 'sertifikasi' },
    { label: 'KTP', field: 'ktp' },
    { label: 'KK', field: 'kk' },
    { label: 'Akte Lahir', field: 'akte' },
    { label: 'Surat Nikah', field: 'suratNikah' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] p-10 shadow-xl shadow-blue-900/5 border border-white">
        <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-10 mb-10 border-b border-blue-50 pb-10">
          <div className="relative group">
            <div className="w-40 h-40 rounded-3xl bg-white border-8 border-blue-50/50 shadow-2xl overflow-hidden flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <UserCircle size={80} className="text-blue-100" />
            </div>
            <label className="absolute -bottom-3 -right-3 bg-blue-600 text-white p-3 rounded-2xl cursor-pointer hover:bg-blue-700 shadow-xl shadow-blue-500/20 active:scale-90 transition-all">
              <Plus size={20} />
              <input type="file" className="hidden" />
            </label>
          </div>
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-3 border border-blue-100">
              Personal Teacher Profile
            </div>
            <h2 className="text-3xl font-black text-blue-950 mb-1">{user.name}</h2>
            <p className="text-blue-600 font-bold text-lg">
               {user.isOwner ? 'Pemilik Aplikasi (Administrator Utama)' : (user.category?.replace('_', ' ') || 'Super Admin')}
            </p>
            <p className="text-blue-400 font-medium flex items-center justify-center md:justify-start gap-1 mt-1">
              <EmailIcon size={14} />
              {user.email || 'Belum diatur'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <h3 className="font-black text-xl flex items-center gap-3 text-blue-900">
              <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
              Identitas & Data Pribadi
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Email Terdaftar</label>
                <input 
                  disabled
                  className="w-full p-4 bg-blue-50/50 border border-transparent rounded-2xl outline-none font-bold text-blue-400 cursor-not-allowed" 
                  value={user.email}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">NIP (Nomor Induk Pegawai)</label>
                <input 
                  className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl outline-none font-bold text-blue-400 cursor-not-allowed" 
                  placeholder="Input NIP"
                  disabled
                  value={formData.nip}
                />
                <p className="text-[8px] font-bold text-blue-300 mt-1 uppercase">*Edit NIP hanya melalui Administrator Utama</p>
              </div>
              <div>
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">NIK (Nomor Induk Kependudukan)</label>
                <input 
                  className="w-full p-4 bg-white border border-blue-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-blue-700" 
                  placeholder="Input NIK"
                  value={formData.nik}
                  onChange={e => setFormData({...formData, nik: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">NUPTK</label>
                <input 
                  className="w-full p-4 bg-white border border-blue-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-blue-700" 
                  placeholder="Input NUPTK"
                  value={formData.nuptk}
                  onChange={e => setFormData({...formData, nuptk: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">NPWP</label>
                <input 
                  className="w-full p-4 bg-white border border-blue-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-blue-700" 
                  placeholder="Input NPWP"
                  value={formData.npwp}
                  onChange={e => setFormData({...formData, npwp: e.target.value})}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-blue-50">
               <h4 className="font-black text-xs text-blue-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Users2 size={16} /> Data Pasangan
               </h4>
               <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Nama Lengkap Pasangan</label>
                    <input 
                      className="w-full p-4 bg-white border border-blue-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-blue-700" 
                      placeholder="Nama sesuai KTP"
                      value={formData.partnerName}
                      onChange={e => setFormData({...formData, partnerName: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">NIK Pasangan</label>
                    <input 
                      className="w-full p-4 bg-white border border-blue-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-blue-700" 
                      placeholder="NIK pasangan"
                      value={formData.partnerNik}
                      onChange={e => setFormData({...formData, partnerNik: e.target.value})}
                    />
                  </div>
               </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-black text-xl flex items-center gap-3 text-blue-900">
              <div className="w-1.5 h-6 bg-sky-500 rounded-full"></div>
              Arsip Berkas Digital
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {profileDocuments.map(doc => (
                <div key={doc.field} className="group p-4 bg-white/50 border border-white rounded-2xl hover:bg-blue-600 hover:shadow-lg cursor-pointer flex flex-col items-center text-center transition-all duration-300">
                  <div className="p-3 bg-blue-50 text-blue-400 rounded-xl group-hover:bg-white/20 group-hover:text-white transition-all mb-3">
                    <Upload size={18} />
                  </div>
                  <span className="text-[10px] font-black text-blue-500 uppercase tracking-tighter group-hover:text-white transition-colors">{doc.label}</span>
                  <input type="file" className="hidden" />
                </div>
              ))}
            </div>
            <div className="p-6 bg-blue-50 rounded-[2rem] border border-blue-100 mt-6">
               <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                 <ShieldAlert size={14} /> Keamanan Data
               </p>
               <p className="text-[11px] text-blue-800/70 leading-relaxed font-medium">Semua berkas yang Anda unggah disimpan secara terenkripsi dan hanya dapat diakses oleh Anda dan Administrator Utama untuk keperluan administrasi resmi sekolah.</p>
            </div>
            <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-700 hover:-translate-y-1 active:scale-95 transition-all mt-4">
              Simpan Perubahan Profil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AccountManagementPage: React.FC<{ 
  teachers: User[], 
  onUpdateTeachers: (teachers: User[]) => void,
  currentUser: User
}> = ({ teachers, onUpdateTeachers, currentUser }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<User>>({});
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});

  const togglePassword = (id: string) => {
    setShowPassword(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleEdit = (teacher: User) => {
    setEditingId(teacher.id);
    setEditData({ nip: teacher.nip, email: teacher.email, password: teacher.password });
  };

  const handleSave = (id: string) => {
    const updated = teachers.map(t => t.id === id ? { ...t, ...editData } : t);
    onUpdateTeachers(updated);
    setEditingId(null);
  };

  const toggleAdminRole = (id: string) => {
    const updated = teachers.map(t => t.id === id ? { ...t, isOwner: !t.isOwner } : t);
    onUpdateTeachers(updated);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-blue-950 leading-tight">Manajemen Akun & Administrator</h2>
          <p className="text-blue-600/70 font-medium text-sm mt-1">Halaman khusus Administrator Utama untuk mengelola akses sistem.</p>
        </div>
        <div className="p-3 bg-white/50 backdrop-blur-md border border-white rounded-[1.5rem] flex items-center gap-3 shadow-sm">
          <ShieldCheck className="text-amber-600" size={24} />
          <div>
            <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Status Akses</p>
            <p className="text-xs font-bold text-amber-900">Admin Utama Terverifikasi</p>
          </div>
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white shadow-xl shadow-blue-900/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/40 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="px-8 py-6">Pendidik</th>
                <th className="px-8 py-6">Status Akses</th>
                <th className="px-8 py-6">Kredensial Login</th>
                <th className="px-8 py-6 text-right">Manajemen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/50 font-medium">
              {teachers.map(teacher => (
                <tr key={teacher.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black shadow-inner ${teacher.isOwner ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                        {teacher.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-black text-blue-950 flex items-center gap-1.5">
                          {teacher.name}
                        </p>
                        <p className="text-[10px] text-blue-400 uppercase font-black tracking-widest">{teacher.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1">
                      {teacher.isOwner ? (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-600 rounded-lg border border-amber-100 w-fit">
                          <ShieldCheck size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Admin Utama</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 text-gray-400 rounded-lg border border-gray-100 w-fit">
                          <UserCircle size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Pendidik</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     {editingId === teacher.id ? (
                        <div className="space-y-2 max-w-[200px]">
                           <div>
                              <label className="text-[8px] font-black text-blue-400 uppercase">Edit NIP</label>
                              <input 
                                 className="w-full p-2 bg-white border border-blue-200 rounded-lg text-xs font-bold focus:ring-2 focus:ring-blue-400 outline-none"
                                 value={editData.nip}
                                 onChange={e => setEditData({...editData, nip: e.target.value})}
                              />
                           </div>
                           <div>
                              <label className="text-[8px] font-black text-blue-400 uppercase">Edit Sandi</label>
                              <input 
                                 className="w-full p-2 bg-white border border-blue-200 rounded-lg text-xs font-bold focus:ring-2 focus:ring-blue-400 outline-none"
                                 value={editData.password}
                                 onChange={e => setEditData({...editData, password: e.target.value})}
                              />
                           </div>
                        </div>
                     ) : (
                        <div className="space-y-1">
                           <p className="text-[10px] font-bold text-blue-800/60 uppercase">NIP: {teacher.nip || '-'}</p>
                           <div className="flex items-center gap-3">
                             <p className="text-xs font-bold text-blue-200 font-mono tracking-widest">
                               {showPassword[teacher.id] ? teacher.password : '••••••••'}
                             </p>
                             <button onClick={() => togglePassword(teacher.id)} className="text-blue-200 hover:text-blue-500 transition-colors">
                               {showPassword[teacher.id] ? <EyeOff size={14} /> : <Eye size={14} />}
                             </button>
                           </div>
                        </div>
                     )}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                       {editingId === teacher.id ? (
                          <>
                             <button onClick={() => setEditingId(null)} className="p-2 text-gray-400 hover:text-gray-600 transition-colors"> <X size={20} /> </button>
                             <button onClick={() => handleSave(teacher.id)} className="p-2 bg-emerald-500 text-white rounded-xl shadow-md hover:bg-emerald-600 transition-all"> <Save size={18} /> </button>
                          </>
                       ) : (
                          <>
                             {teacher.id !== currentUser.id && (
                                <button 
                                 onClick={() => toggleAdminRole(teacher.id)}
                                 className={`p-2 rounded-xl transition-all shadow-sm ${teacher.isOwner ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-amber-50 text-amber-600 hover:bg-amber-100'}`}
                                 title={teacher.isOwner ? 'Hapus Akses Admin' : 'Jadikan Admin Utama'}
                                >
                                  {teacher.isOwner ? <UserMinus size={18} /> : <UserPlus size={18} />}
                                </button>
                             )}
                             <button onClick={() => handleEdit(teacher)} className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all"> <Settings size={18} /> </button>
                          </>
                       )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StudentsPage: React.FC<{ user: User }> = ({ user }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudent, setNewStudent] = useState<Partial<Student>>({
    isPkhRecipient: false,
    acceptedClass: 'Kelas 1',
    entryYear: '2026'
  });

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const student: Student = {
      id: Math.random().toString(36).substr(2, 9),
      name: newStudent.name || '',
      pob: newStudent.pob || '',
      dob: newStudent.dob || '',
      address: newStudent.address || '',
      nik: newStudent.nik || '',
      motherName: newStudent.motherName || '',
      fatherName: newStudent.fatherName || '',
      fatherJob: newStudent.fatherJob || '',
      motherJob: newStudent.motherJob || '',
      phone: newStudent.phone || '',
      income: newStudent.income || '',
      siblingsCount: newStudent.siblingsCount || '',
      childOrder: newStudent.childOrder || '',
      isPkhRecipient: !!newStudent.isPkhRecipient,
      acceptedClass: newStudent.acceptedClass || '',
      entryYear: newStudent.entryYear || '',
    };
    setStudents([...students, student]);
    setShowAddForm(false);
    setNewStudent({ isPkhRecipient: false, acceptedClass: 'Kelas 1', entryYear: '2026' });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-blue-950 leading-tight">Buku Induk & PPDB</h2>
          <p className="text-blue-600/70 font-medium text-sm mt-1">Sistem Penerimaan Peserta Didik Baru Terintegrasi</p>
        </div>
        {user.isOwner && (
          <button 
            onClick={() => setShowAddForm(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
          >
            <Plus size={16} />
            Input Siswa Baru
          </button>
        )}
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-blue-950/60 z-50 flex items-center justify-center p-4 backdrop-blur-md overflow-y-auto">
          <div className="bg-white rounded-[2.5rem] w-full max-w-4xl my-8 overflow-hidden shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
            <div className="p-8 bg-blue-600 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <GraduationCap size={24} />
                <div>
                  <h3 className="text-xl font-black leading-none">Pendaftaran Murid Baru</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mt-1">Lengkapi data biodata murid dan keluarga</p>
                </div>
              </div>
              <button onClick={() => setShowAddForm(false)} className="hover:bg-white/20 p-2 rounded-xl transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddStudent} className="p-8 space-y-8 overflow-y-auto max-h-[70vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Data Pribadi */}
                <div className="lg:col-span-3 pb-2 border-b border-blue-50 flex items-center gap-2 text-blue-600">
                   <UserCircle size={18} />
                   <h4 className="font-black text-xs uppercase tracking-widest">Identitas Peserta Didik</h4>
                </div>
                <div className="md:col-span-2">
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Nama Lengkap Murid</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Input nama lengkap" onChange={e => setNewStudent({...newStudent, name: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">NIK Murid</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="16 Digit NIK" onChange={e => setNewStudent({...newStudent, nik: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Tempat Lahir</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Contoh: Gowa" onChange={e => setNewStudent({...newStudent, pob: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Tanggal Lahir</label>
                  <input required type="date" className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" onChange={e => setNewStudent({...newStudent, dob: e.target.value})} />
                </div>
                <div className="md:col-span-1">
                   <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Anak Ke</label>
                   <input required type="number" className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="1" onChange={e => setNewStudent({...newStudent, childOrder: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Jumlah Bersaudara</label>
                  <input required type="number" className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="0" onChange={e => setNewStudent({...newStudent, siblingsCount: e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Alamat Lengkap</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Jalan, RT/RW, Dusun" onChange={e => setNewStudent({...newStudent, address: e.target.value})} />
                </div>

                {/* Data Orang Tua */}
                <div className="lg:col-span-3 pb-2 border-b border-blue-50 flex items-center gap-2 text-sky-600 mt-4">
                   <Users2 size={18} />
                   <h4 className="font-black text-xs uppercase tracking-widest">Data Orang Tua / Wali</h4>
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Nama Ayah</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Nama ayah" onChange={e => setNewStudent({...newStudent, fatherName: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Pekerjaan Ayah</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Pekerjaan ayah" onChange={e => setNewStudent({...newStudent, fatherJob: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Nama Ibu</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Nama ibu" onChange={e => setNewStudent({...newStudent, motherName: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Pekerjaan Ibu</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Pekerjaan ibu" onChange={e => setNewStudent({...newStudent, motherJob: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">No. HP Orang Tua</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-200" size={16} />
                    <input required className="w-full pl-12 pr-4 py-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="08..." onChange={e => setNewStudent({...newStudent, phone: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Penghasilan Ayah/Ibu</label>
                  <div className="relative">
                    <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-200" size={16} />
                    <input required className="w-full pl-12 pr-4 py-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Contoh: Rp. 2.000.000" onChange={e => setNewStudent({...newStudent, income: e.target.value})} />
                  </div>
                </div>

                {/* Data Lainnya */}
                <div className="lg:col-span-3 pb-2 border-b border-blue-50 flex items-center gap-2 text-indigo-600 mt-4">
                   <FileBadge size={18} />
                   <h4 className="font-black text-xs uppercase tracking-widest">Status Ekonomi & Sekolah</h4>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-blue-50/30 rounded-2xl cursor-pointer hover:bg-white hover:ring-4 hover:ring-blue-50 transition-all border border-transparent" onClick={() => setNewStudent({...newStudent, isPkhRecipient: !newStudent.isPkhRecipient})}>
                   <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all ${newStudent.isPkhRecipient ? 'bg-blue-500 border-blue-500' : 'border-blue-200 bg-white'}`}>
                      {newStudent.isPkhRecipient && <CheckCircle size={16} className="text-white" />}
                   </div>
                   <span className="text-[11px] font-black text-blue-900 uppercase tracking-widest">Penerima PKH / KIP?</span>
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Diterima di Kelas</label>
                  <select className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" onChange={e => setNewStudent({...newStudent, acceptedClass: e.target.value})}>
                    <option>Kelas 1</option><option>Kelas 2</option><option>Kelas 3</option><option>Kelas 4</option><option>Kelas 5</option><option>Kelas 6</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Tahun Masuk</label>
                  <input required type="number" className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" value={newStudent.entryYear} onChange={e => setNewStudent({...newStudent, entryYear: e.target.value})} />
                </div>
              </div>

              <div className="pt-6 flex gap-4">
                <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 py-4 bg-blue-50 rounded-2xl font-black uppercase tracking-widest text-blue-600 hover:bg-blue-100 transition-all active:scale-95">Batal</button>
                <button type="submit" className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2"> <Save size={18} /> Simpan Data Murid </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white shadow-xl shadow-blue-900/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/40 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Nama Murid</th>
                <th className="px-8 py-5">TTL & Alamat</th>
                <th className="px-8 py-5">NIK & Orang Tua</th>
                <th className="px-8 py-5">Ekonomi</th>
                <th className="px-8 py-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/50 font-medium">
              {students.length === 0 ? (
                <tr><td colSpan={5} className="px-8 py-20 text-center text-blue-300 font-bold uppercase tracking-widest">Database Peserta Didik Kosong</td></tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="px-8 py-5"><p className="text-sm font-black text-blue-950">{s.name}</p><p className="text-[9px] font-black text-blue-500 uppercase">{s.acceptedClass} - TP {s.entryYear}</p></td>
                    <td className="px-8 py-5"><p className="text-xs font-bold text-blue-800/80">{s.pob}, {s.dob}</p><p className="text-[9px] text-blue-400">{s.address}</p></td>
                    <td className="px-8 py-5"><p className="text-xs font-mono font-bold text-blue-600/60">{s.nik}</p><p className="text-[9px] text-blue-400 uppercase">Ayah: {s.fatherName}</p></td>
                    <td className="px-8 py-5">
                       {s.isPkhRecipient && <span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-700 rounded-md text-[8px] font-black uppercase mr-2 border border-blue-200">PKH</span>}
                       <span className="text-[10px] font-bold text-blue-600/70">{s.income}</span>
                    </td>
                    <td className="px-8 py-5 text-right"><button className="p-2 text-blue-200 hover:text-red-500 transition-colors" onClick={() => setStudents(students.filter(std => std.id !== s.id))}><Trash2 size={16} /></button></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const MailPage: React.FC<{ user: User }> = ({ user }) => {
  const [mails, setMails] = useState<Mail[]>([]);
  const [showForm, setShowForm] = useState<{show: boolean, type: 'IN' | 'OUT'}>({show: false, type: 'IN'});
  const [newMail, setNewMail] = useState<Partial<Mail>>({ type: 'IN' });

  const handleAddMail = (e: React.FormEvent) => {
    e.preventDefault();
    const mail: Mail = {
      id: Math.random().toString(36).substr(2, 9),
      type: showForm.type,
      number: newMail.number || '',
      date: newMail.date || '',
      destinationOrSource: newMail.destinationOrSource || '',
      signatory: newMail.signatory || '',
      subject: newMail.subject || '',
      fileUrl: '#'
    };
    setMails([...mails, mail]);
    setShowForm({show: false, type: 'IN'});
    setNewMail({ type: 'IN' });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-blue-950 leading-tight">Manajemen Persuratan</h2>
          <p className="text-blue-600/70 font-medium text-sm mt-1">Arsip digital sistem surat masuk & keluar sekolah</p>
        </div>
        {user.isOwner && (
          <div className="flex gap-3">
            <button onClick={() => setShowForm({show: true, type: 'IN'})} className="px-6 py-3 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
               <Inbox size={16} /> Input Surat Masuk
            </button>
            <button onClick={() => setShowForm({show: true, type: 'OUT'})} className="px-6 py-3 bg-sky-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-sky-700 transition-all shadow-lg shadow-sky-500/20 flex items-center gap-2">
               <Send size={16} /> Input Surat Keluar
            </button>
          </div>
        )}
      </div>

      {showForm.show && (
        <div className="fixed inset-0 bg-blue-950/60 z-50 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className={`p-8 ${showForm.type === 'IN' ? 'bg-blue-600' : 'bg-sky-600'} text-white flex justify-between items-center`}>
              <div className="flex items-center gap-3">
                {showForm.type === 'IN' ? <Inbox size={24} /> : <Send size={24} />}
                <div>
                  <h3 className="text-xl font-black leading-none">Input Surat {showForm.type === 'IN' ? 'Masuk' : 'Keluar'}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mt-1">Arsip Digital Persuratan Sekolah</p>
                </div>
              </div>
              <button onClick={() => setShowForm({show: false, type: 'IN'})} className="hover:bg-white/20 p-2 rounded-xl transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddMail} className="p-8 space-y-5">
              <div>
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Nomor Surat</label>
                <div className="relative">
                  <FileDigit className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-200" size={18} />
                  <input required className="w-full pl-12 pr-4 py-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Nomor surat lengkap" onChange={e => setNewMail({...newMail, number: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Tanggal Surat</label>
                  <input required type="date" className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" onChange={e => setNewMail({...newMail, date: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Perihal</label>
                  <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Perihal surat" onChange={e => setNewMail({...newMail, subject: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">{showForm.type === 'IN' ? 'Asal Surat' : 'Tujuan Surat'}</label>
                <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder={showForm.type === 'IN' ? "Instansi pengirim" : "Instansi tujuan"} onChange={e => setNewMail({...newMail, destinationOrSource: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-black text-blue-300 uppercase tracking-widest block mb-2">Pejabat Penandatangan</label>
                <input required className="w-full p-4 bg-blue-50/30 border border-transparent rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-950" placeholder="Nama pejabat/penandatangan" onChange={e => setNewMail({...newMail, signatory: e.target.value})} />
              </div>
              <div className="border-2 border-dashed border-blue-100 rounded-2xl p-6 text-center hover:border-blue-300 transition-colors cursor-pointer bg-blue-50/20">
                 <Upload className="mx-auto text-blue-200 mb-2" size={24} />
                 <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Klik untuk Scan Dokumen Surat</p>
              </div>

              <div className="pt-4 flex gap-4">
                <button type="button" onClick={() => setShowForm({show: false, type: 'IN'})} className="flex-1 py-4 bg-blue-50 rounded-2xl font-black uppercase tracking-widest text-blue-400 hover:bg-blue-100 transition-all">Batal</button>
                <button type="submit" className={`flex-1 py-4 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all ${showForm.type === 'IN' ? 'bg-blue-600 shadow-blue-500/20 hover:bg-blue-700' : 'bg-sky-600 shadow-sky-500/20 hover:bg-sky-700'}`}>Simpan Surat</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Surat Masuk */}
        <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white shadow-xl shadow-blue-900/5 overflow-hidden">
          <div className="p-6 bg-blue-50 border-b border-blue-100 flex justify-between items-center">
            <h3 className="text-sm font-black text-blue-900 uppercase tracking-widest flex items-center gap-2">
               <Inbox size={18} /> Kotak Masuk
            </h3>
            <span className="text-[10px] font-black text-blue-400 uppercase">{mails.filter(m => m.type === 'IN').length} Dokumen</span>
          </div>
          <div className="divide-y divide-white/50">
             {mails.filter(m => m.type === 'IN').length === 0 ? (
               <div className="p-10 text-center"><p className="text-xs font-black text-gray-300 uppercase tracking-widest">Belum ada arsip surat masuk</p></div>
             ) : (
               mails.filter(m => m.type === 'IN').map(m => (
                 <div key={m.id} className="p-5 hover:bg-blue-50/50 transition-colors">
                    <p className="text-[9px] font-black text-blue-600 uppercase mb-1">{m.date} - No: {m.number}</p>
                    <p className="text-sm font-black text-blue-950">{m.subject}</p>
                    <p className="text-[10px] text-blue-400 font-bold uppercase mt-1">Asal: {m.destinationOrSource}</p>
                    <p className="text-[9px] text-blue-300 font-bold uppercase">Pejabat: {m.signatory}</p>
                 </div>
               ))
             )}
          </div>
        </div>

        {/* Surat Keluar */}
        <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white shadow-xl shadow-blue-900/5 overflow-hidden">
          <div className="p-6 bg-sky-50 border-b border-sky-100 flex justify-between items-center">
            <h3 className="text-sm font-black text-sky-900 uppercase tracking-widest flex items-center gap-2">
               <Send size={18} /> Kotak Keluar
            </h3>
            <span className="text-[10px] font-black text-sky-400 uppercase">{mails.filter(m => m.type === 'OUT').length} Dokumen</span>
          </div>
          <div className="divide-y divide-white/50">
             {mails.filter(m => m.type === 'OUT').length === 0 ? (
               <div className="p-10 text-center"><p className="text-xs font-black text-gray-300 uppercase tracking-widest">Belum ada arsip surat keluar</p></div>
             ) : (
               mails.filter(m => m.type === 'OUT').map(m => (
                 <div key={m.id} className="p-5 hover:bg-blue-50/50 transition-colors">
                    <p className="text-[9px] font-black text-sky-600 uppercase mb-1">{m.date} - No: {m.number}</p>
                    <p className="text-sm font-black text-blue-950">{m.subject}</p>
                    <p className="text-[10px] text-blue-400 font-bold uppercase mt-1">Tujuan: {m.destinationOrSource}</p>
                    <p className="text-[9px] text-blue-300 font-bold uppercase">Pejabat: {m.signatory}</p>
                 </div>
               ))
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

const GradesPage: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-blue-950 leading-tight">Rekapitulasi Nilai</h2>
          <p className="text-blue-600/70 font-medium text-sm mt-1">Laporan nilai unit: {user.classId || 'Mata Pelajaran'}</p>
        </div>
      </div>
      <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white shadow-xl shadow-blue-900/5 p-12 text-center">
         <Bell className="text-blue-100 mx-auto mb-4" size={48} />
         <p className="text-xs font-black text-blue-300 uppercase tracking-widest">Sistem Rekapitulasi Sedang Disinkronkan</p>
      </div>
    </div>
  );
};

const InfoPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="bg-white/70 backdrop-blur-md rounded-[3rem] p-12 shadow-xl shadow-blue-900/5 border border-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-sky-600 to-indigo-600"></div>
        <div className="w-24 h-24 bg-blue-600 rounded-[2rem] mx-auto flex items-center justify-center text-white mb-8 transform rotate-6 shadow-2xl shadow-blue-500/30">
           <Info size={48} />
        </div>
        <h2 className="text-4xl font-black text-blue-950 mb-6 tracking-tight">Eksosistem Digital Appakase're</h2>
        <p className="text-xl text-blue-800 leading-relaxed italic max-w-2xl mx-auto font-medium">"{ABOUT_TEXT}"</p>
      </div>
    </div>
  );
};

const PresencePage: React.FC<{ user: User }> = ({ user }) => {
  const [isScanning, setIsScanning] = useState(false);
  const simulateScan = () => { setIsScanning(true); setTimeout(() => { setIsScanning(false); }, 2000); };
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white/70 backdrop-blur-md rounded-[2.5rem] p-10 shadow-xl shadow-blue-900/5 border border-white text-center">
        <QrCode size={160} className="mx-auto mb-8 text-blue-600 opacity-20" />
        <h2 className="text-2xl font-black text-blue-950 mb-2">Presensi Mandiri</h2>
        <p className="text-sm text-blue-600/60 mb-10">Pindai kode QR harian di sekolah.</p>
        <button onClick={simulateScan} disabled={isScanning} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-blue-700 transition-all">
          {isScanning ? 'Memproses...' : 'Mulai Pindai'}
        </button>
      </div>
    </div>
  );
};

// --- Main Login ---

const LoginPage: React.FC<{ 
  teachers: User[], 
  onLogin: (user: User) => void 
}> = ({ teachers, onLogin }) => {
  const [nip, setNip] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Sistem login mencari berdasarkan NIP yang diperbarui
    const foundUser = teachers.find(u => u.nip === nip && u.password === password);
    if (foundUser) {
      onLogin(foundUser);
    } else {
      setError('NIP/NIK atau Kata Sandi salah!');
      setTimeout(() => setError(''), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Login Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-200/40 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-sky-200/40 rounded-full blur-[120px]"></div>
      
      <div className="bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-700 relative z-10 border border-white">
        <div className="bg-blue-600 p-10 text-center text-white relative">
          <div className="w-16 h-16 bg-white/20 rounded-[1.5rem] mx-auto flex items-center justify-center text-white mb-4 backdrop-blur-md border border-white/30 shadow-2xl">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter mb-1 uppercase">{APP_NAME}</h1>
          <p className="text-blue-50 text-[10px] font-bold tracking-[0.2em] uppercase opacity-70">Portal Digital Terpusat</p>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="p-4 bg-blue-50 rounded-2xl mb-4 border border-blue-100">
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Akses Sistem (Resmi)</p>
              <p className="text-[11px] font-medium text-blue-800 leading-relaxed">Masukkan Nomor Induk (NIP/NIK) dan Kata Sandi Anda untuk terhubung masuk.</p>
            </div>

            <div>
              <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2">Nomor Induk (NIP/NIK)</label>
              <div className="relative">
                <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-200" size={18} />
                <input required className="w-full pl-12 pr-4 py-4 bg-white border border-blue-50 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-blue-950" placeholder="Masukkan NIP/NIK" value={nip} onChange={e => setNip(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2">Kata Sandi Akun</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-200" size={18} />
                <input type={showPwd ? 'text' : 'password'} required className="w-full pl-12 pr-12 py-4 bg-white border border-blue-50 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-blue-950" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-200 hover:text-blue-500 transition-colors">
                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 rounded-xl border border-red-100 animate-bounce">
                <p className="text-center text-[10px] font-black text-red-600 uppercase tracking-widest">{error}</p>
              </div>
            )}

            <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-3">
              Terhubung Masuk
              <ChevronRight size={18} />
            </button>
          </form>
          <div className="mt-8 pt-6 border-t border-blue-50 text-center">
            <p className="text-[10px] text-blue-300 font-bold uppercase tracking-widest mb-1 italic">Exclusive Access System</p>
            <p className="text-xs text-blue-600 font-black">{DESIGNER_NAME}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [teachers, setTeachers] = useState<User[]>(MOCK_TEACHERS);

  // Fungsi untuk memperbarui data guru secara global
  const handleUpdateTeachers = (updatedTeachers: User[]) => {
    setTeachers(updatedTeachers);
    // Sinkronisasi data user yang sedang login jika datanya diubah di Manajemen Akun
    if (user) {
      const updatedCurrentUser = updatedTeachers.find(t => t.id === user.id);
      if (updatedCurrentUser) {
        setUser(updatedCurrentUser);
      }
    }
  };

  if (!user) {
    return <LoginPage teachers={teachers} onLogin={setUser} />;
  }

  // Definisikan semua menu items
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Utama', icon: LayoutDashboard },
    { id: 'profile', label: 'Profil Guru Mandiri', icon: UserCircle },
    { id: 'presence', label: 'Presensi Digital', icon: QrCode },
    { id: 'students', label: 'Buku Induk & PPDB', icon: GraduationCap, restricted: true },
    { id: 'mail', label: 'Manajemen Persuratan', icon: MailIcon, restricted: true },
    { id: 'grades', label: 'Rekapitulasi Nilai', icon: Bell },
    { id: 'accounts', label: 'Manajemen Akun', icon: UserCheck, restricted: true },
    { id: 'info', label: 'Informasi Sistem', icon: Info },
  ];

  // Filter menu items: Jika bukan Owner, sembunyikan item restricted
  const visibleMenuItems = menuItems.filter(item => !item.restricted || user.isOwner);

  return (
    <div className="min-h-screen flex bg-blue-50/50 relative overflow-hidden">
      {/* Aesthetic Dashboard Background Elements - BIRU MUDA CERAH */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-blue-200/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-sky-200/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[35%] h-[35%] bg-blue-100/20 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-blue-50/40 to-sky-50/30 backdrop-blur-[2px]"></div>
      </div>

      {sidebarOpen && ( <div className="fixed inset-0 bg-blue-950/60 z-40 lg:hidden backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSidebarOpen(false)} /> )}
      
      <aside className={`fixed inset-y-0 left-0 z-50 w-80 bg-white/80 backdrop-blur-xl border-r border-white/50 transform transition-transform duration-500 lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 border-b border-blue-50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20">A</div>
            <div>
              <span className="text-xl font-black text-blue-900 tracking-tighter uppercase leading-none block">Appakase're</span>
              <span className="text-[8px] font-black text-blue-300 uppercase tracking-[0.2em]">SD INPRES PANGKABINANGA</span>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-blue-400 hover:text-blue-600 p-2"> <X size={20} /> </button>
        </div>
        <nav className="p-6 space-y-2">
          <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest px-4 mb-4">Navigasi Dashboard</p>
          {visibleMenuItems.map(item => ( 
            <SidebarItem 
              key={item.id} 
              icon={item.icon} 
              label={item.label} 
              active={activeTab === item.id} 
              restricted={item.restricted} 
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }} 
            /> 
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        <Header user={user} onLogout={() => setUser(null)} onToggleSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            {/* Navigasi Content Guards */}
            {activeTab === 'dashboard' && <DashboardHome user={user} onNavigate={setActiveTab} />}
            {activeTab === 'profile' && <ProfilePage user={user} />}
            {activeTab === 'presence' && <PresencePage user={user} />}
            {activeTab === 'info' && <InfoPage />}
            {activeTab === 'grades' && <GradesPage user={user} />}
            
            {/* Restricted Pages - Hanya Admin Utama yang bisa melihat */}
            {activeTab === 'students' && (
              user.isOwner ? <StudentsPage user={user} /> : <div className="p-10 text-center font-black text-red-500 uppercase tracking-widest bg-white rounded-3xl border border-red-100 shadow-xl">Akses Ditolak: Hanya untuk Administrator Utama</div>
            )}
            {activeTab === 'mail' && (
              user.isOwner ? <MailPage user={user} /> : <div className="p-10 text-center font-black text-red-500 uppercase tracking-widest bg-white rounded-3xl border border-red-100 shadow-xl">Akses Ditolak: Hanya untuk Administrator Utama</div>
            )}
            {activeTab === 'accounts' && (
              user.isOwner ? <AccountManagementPage teachers={teachers} onUpdateTeachers={handleUpdateTeachers} currentUser={user} /> : <div className="p-10 text-center font-black text-red-500 uppercase tracking-widest bg-white rounded-3xl border border-red-100 shadow-xl">Akses Ditolak: Hanya untuk Administrator Utama</div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
