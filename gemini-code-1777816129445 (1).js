import React, { useState } from 'react';
import { 
  LayoutDashboard, PlusCircle, History, Calendar as CalendarIcon, 
  Settings, User, Bell, Search, MoreVertical, Star, BookOpen,
  CheckCircle2, Circle, Plus, ChevronLeft, ChevronRight, School
} from 'lucide-react';

// Mengubah nama komponen utama agar lebih relevan dengan SMANEKA
export default function SmanekaPortal() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [todos, setTodos] = useState([
    { id: 1, text: 'Review materi matriks', completed: false },
    { id: 2, text: 'Kerjakan soal hal 45', completed: true },
  ]);
  const [newTodo, setNewTodo] = useState('');

  // Data Simulasi Tugas Mendatang - Tahun diperbarui ke 2026
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Tugas Matematika - Aljabar', deadline: '25 Mei 2026', daysLeft: 22, progress: 80 },
    { id: 2, title: 'Tugas Biologi - Sel', deadline: '30 Mei 2026', daysLeft: 27, progress: 60 },
    { id: 3, title: 'Tugas Sejarah', deadline: '21 Mei 2026', daysLeft: 18, progress: 40 },
    { id: 4, title: 'Tugas Fisika', deadline: '28 Mei 2026', daysLeft: 25, progress: 30 },
    { id: 5, title: 'Tugas Kimia', deadline: '20 Mei 2026', daysLeft: 17, progress: 10 },
    { id: 6, title: 'Tugas B. Indonesia', deadline: '21 Mei 2026', daysLeft: 18, progress: 50 },
  ]);

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const markTaskDone = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="flex h-screen bg-[#F0EEFF] font-sans overflow-hidden relative">
      {/* Elemen Dekoratif Latar Belakang */}
      <div className="absolute top-10 left-1/4 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      <div className="absolute bottom-10 right-1/4 w-48 h-48 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-purple-100 flex flex-col z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        {/* Bagian Logo - Dipastikan hanya SMANEKA */}
        <div className="p-6 flex flex-col items-center border-b border-purple-50">
          <div className="w-16 h-16 bg-[#5D50C6] rounded-full flex items-center justify-center mb-3 shadow-lg shadow-indigo-200">
            <School className="text-white" size={32} />
          </div>
          <h1 className="text-sm font-bold tracking-[0.1em] text-[#3D307A]">WWW.SMANEKA.COM</h1>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-medium text-center">
            SMAN 1 Kepanjen<br/>Portal Akademik
          </p>
        </div>
        
        {/* Navigasi Utama */}
        <nav className="flex-1 py-6 px-4 space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Beranda" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarItem icon={<PlusCircle size={20} />} label="Input Tugas" active={activeTab === 'tambah'} onClick={() => setActiveTab('tambah')} />
          <SidebarItem icon={<History size={20} />} label="Riwayat" active={activeTab === 'riwayat'} onClick={() => setActiveTab('riwayat')} />
          <SidebarItem icon={<CalendarIcon size={20} />} label="Jadwal" active={activeTab === 'kalender'} onClick={() => setActiveTab('kalender')} />
          
          <div className="pt-6 mt-6 border-t border-purple-50 space-y-2">
            <SidebarItem icon={<Settings size={20} />} label="Pengaturan" active={activeTab === 'pengaturan'} onClick={() => setActiveTab('pengaturan')} />
            <SidebarItem icon={<User size={20} />} label="Profil" active={activeTab === 'profil'} onClick={() => setActiveTab('profil')} />
          </div>
        </nav>

        <div className="p-6 flex justify-center opacity-80">
          <BookOpen size={60} className="text-[#5D50C6]" />
        </div>
      </aside>

      {/* --- KONTEN UTAMA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto z-10">
        
        {/* Header Atas */}
        <header className="px-8 py-6 flex justify-between items-center sticky top-0 bg-[#F0EEFF]/90 backdrop-blur-md z-20">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-[#3D307A] tracking-tight">Smaneka<span className="text-[#5D50C6]">.id</span></h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari materi/tugas..." 
                className="pl-10 pr-4 py-2 bg-white rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 w-64 shadow-sm"
              />
            </div>
            
            <button className="relative p-2 bg-white rounded-full shadow-sm text-gray-600 hover:text-[#5D50C6] transition">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            
            <div className="flex items-center gap-3 bg-white py-1.5 px-3 rounded-full shadow-sm cursor-pointer">
              <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center text-purple-700 font-bold">
                S
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-gray-800 leading-tight">Siswa Smaneka</p>
                <p className="text-xs text-gray-500">Kelas XII MIPA</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 pt-2 max-w-7xl mx-auto w-full space-y-6">
          
          {/* Section Selamat Datang */}
          <div>
            <h1 className="text-3xl font-bold text-[#3D307A] mb-4">Selamat Datang di Portal SMANEKA</h1>
            
            <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden flex justify-between items-center border border-white">
              <div className="max-w-2xl relative z-10">
                <h3 className="text-xl font-bold text-[#3D307A] mb-2">SMANEKA - Partner Belajar Siswa</h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Gunakan portal ini untuk memantau semua tugas sekolah dan memastikan Anda tetap terorganisir sepanjang tahun ajaran 2026.
                </p>
                <button className="bg-[#5D50C6] hover:bg-[#4A3B9C] text-white px-6 py-2 rounded-xl text-sm font-medium transition shadow-lg shadow-purple-200">
                  Panduan Penggunaan
                </button>
              </div>
              <div className="absolute right-10 -bottom-4 text-purple-200 opacity-50 transform rotate-12">
                <BookOpen size={160} />
              </div>
              <Star className="absolute top-6 right-32 text-yellow-400 fill-yellow-400" size={32} />
            </div>
          </div>

          {/* Daftar Tugas */}
          <div>
            <h3 className="text-xl font-bold text-[#3D307A] mb-4">Tugas Mendatang</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {tasks.map(task => (
                <div key={task.id} className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-purple-50">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-[#3D307A] text-sm leading-tight pr-4">{task.title}</h4>
                    <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={16} /></button>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">Batas: {task.deadline}</p>
                  
                  <div className="mb-4">
                    <p className="text-2xl font-extrabold text-[#3D307A] mb-2">{task.daysLeft} hari lagi</p>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-[#5D50C6] h-1.5 rounded-full" style={{ width: `${task.progress}%` }}></div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <button className="flex-1 py-2 text-sm font-semibold text-[#5D50C6] border border-[#5D50C6] rounded-xl hover:bg-purple-50 transition">
                      Detail
                    </button>
                    <button 
                      onClick={() => markTaskDone(task.id)}
                      className="flex-1 py-2 text-sm font-semibold text-white bg-[#5D50C6] rounded-xl hover:bg-[#4A3B9C] shadow-md shadow-purple-200 transition"
                    >
                      Selesai
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bagian Bawah */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-10">
            
            {/* Daftar Agenda */}
            <div className="bg-white p-6 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-[#3D307A]">Agenda Harian</h3>
                <MoreVertical size={16} className="text-gray-400" />
              </div>
              <div className="flex gap-2 mb-4">
                <input 
                  type="text" 
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
                  placeholder="Catat agenda hari ini..." 
                  className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-200"
                />
                <button 
                  onClick={handleAddTodo}
                  className="bg-[#5D50C6] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#4A3B9C] transition"
                >
                  Simpan
                </button>
              </div>
              <div className="space-y-3">
                {todos.map(todo => (
                  <div key={todo.id} className="flex items-center gap-3 group cursor-pointer" onClick={() => toggleTodo(todo.id)}>
                    {todo.completed ? 
                      <CheckCircle2 size={20} className="text-green-500" /> : 
                      <Circle size={20} className="text-gray-300 group-hover:text-purple-400 transition" />
                    }
                    <span className={`text-sm ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                      {todo.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Panel Notifikasi & Progres */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-[#3D307A] mb-3">Notifikasi Portal</h3>
                  <p className="text-xs text-gray-500 mb-2">Peringatan Deadline:</p>
                  <div className="space-y-2">
                    <select className="block w-32 bg-gray-50 border border-gray-100 text-sm rounded-lg px-3 py-1.5 outline-none focus:ring-1 focus:ring-purple-300">
                      <option>1 hari sebelumnya</option>
                      <option>2 hari sebelumnya</option>
                    </select>
                  </div>
                </div>
                <div className="bg-orange-100 w-20 h-20 rounded-2xl flex items-center justify-center">
                  <Bell size={40} className="text-orange-400 fill-orange-400" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-[#3D307A]">Progres Belajar</h3>
                  <MoreVertical size={16} className="text-gray-400" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">Materi Semester 1</span>
                    <span className="text-gray-500">33%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="bg-[#5D50C6] h-1.5 rounded-full w-1/3"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Kalender Akademik */}
            <div className="bg-white p-6 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-[#3D307A]">Kalender Akademik</h3>
                <div className="flex gap-2">
                  <button className="p-1 hover:bg-gray-100 rounded-full"><ChevronLeft size={18} className="text-gray-500"/></button>
                  <button className="p-1 hover:bg-gray-100 rounded-full"><ChevronRight size={18} className="text-gray-500"/></button>
                </div>
              </div>
              
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb', 'Mg'].map(day => (
                  <div key={day} className="text-xs font-semibold text-gray-500">{day}</div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-y-2 text-center text-sm text-gray-700">
                <div className="p-1.5"></div><div className="p-1.5"></div><div className="p-1.5"></div><div className="p-1.5"></div><div className="p-1.5"></div><div className="p-1.5">1</div><div className="p-1.5">2</div>
                <div className="p-1.5">3</div><div className="p-1.5 text-white">
                  <div className="w-7 h-7 mx-auto bg-[#5D50C6] rounded-full flex items-center justify-center shadow-md shadow-purple-200">4</div>
                </div>
                <div className="p-1.5">5</div><div className="p-1.5">6</div><div className="p-1.5">7</div><div className="p-1.5">8</div><div className="p-1.5">9</div>
                {/* Sisanya diisi sesuai tanggal saat ini */}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

// Sub-komponen Sidebar
function SidebarItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 relative
        ${active 
          ? 'bg-[#F4F2FF] text-[#5D50C6] font-semibold' 
          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
        }
      `}
    >
      <div className={`${active ? 'text-[#5D50C6]' : 'text-gray-400'}`}>
        {icon}
      </div>
      <span className="text-sm">{label}</span>
      {active && (
        <div className="ml-auto w-1.5 h-6 bg-[#5D50C6] rounded-l-full absolute right-0"></div>
      )}
    </button>
  );
}