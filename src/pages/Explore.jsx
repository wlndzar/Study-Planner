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
      <h1 className="text-2xl font-bold mb-4">Explore Tugas</h1>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Cari judul atau mata pelajaran..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded px-3 py-2"
        />
        <select
          value={filterPrioritas}
          onChange={(e) => setFilterPrioritas(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="Semua">Semua Prioritas</option>
          <option value="Tinggi">Tinggi</option>
          <option value="Sedang">Sedang</option>
          <option value="Rendah">Rendah</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="Semua">Semua Status</option>
          <option value="Belum">Belum</option>
          <option value="Sedang">Sedang</option>
          <option value="Selesai">Selesai</option>
        </select>
      </div>

      {/* Daftar */}
      {filtered.length === 0 ? (
        <EmptyState message="Tidak ada tugas yang sesuai dengan pencarian atau filter." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}