import { useState } from 'react';
import useTasks from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';

export default function Explore() {
  const { tasks } = useTasks();
  const [search, setSearch] = useState('');
  const [filterPrioritas, setFilterPrioritas] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');

  const filtered = tasks.filter((task) => {
    const matchSearch =
      task.judul.toLowerCase().includes(search.toLowerCase()) ||
      task.mataPelajaran.toLowerCase().includes(search.toLowerCase());
    const matchPrioritas = filterPrioritas === 'Semua' || task.prioritas === filterPrioritas;
    const matchStatus = filterStatus === 'Semua' || task.status === filterStatus;
    return matchSearch && matchPrioritas && matchStatus;
  });

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-red-600 bg-clip-text text-transparent">
          Explore Tugas
        </h1>
        <p className="text-gray-500 mt-1">Cari dan filter tugas belajarmu</p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-5 mb-8 border border-blue-100">
        <div className="flex flex-col lg:flex-row gap-4">
          <input
            type="text"
            placeholder="Cari judul atau mata pelajaran..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select
            value={filterPrioritas}
            onChange={(e) => setFilterPrioritas(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Semua">Semua Prioritas</option>
            <option value="Tinggi">Tinggi</option>
            <option value="Sedang">Sedang</option>
            <option value="Rendah">Rendah</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Semua">Semua Status</option>
            <option value="Belum">Belum</option>
            <option value="Sedang">Sedang</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
      </div>

      {/* Hasil */}
      <div className="mb-4 text-sm text-gray-500">
        Menampilkan {filtered.length} dari {tasks.length} tugas
      </div>

      {filtered.length === 0 ? (
        <EmptyState message="Tidak ada tugas yang sesuai dengan pencarian atau filter." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}