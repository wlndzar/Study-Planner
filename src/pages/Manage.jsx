import { useState } from 'react';
import useTasks from '../hooks/useTasks';
import PriorityBadge from '../components/PriorityBadge';

const emptyForm = {
  judul: '',
  mataPelajaran: '',
  deadline: '',
  prioritas: 'Sedang',
  status: 'Belum',
  catatan: '',
};

export default function Manage() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Hapus error saat user mengetik
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.judul.trim()) newErrors.judul = 'Judul wajib diisi';
    if (!form.mataPelajaran.trim()) newErrors.mataPelajaran = 'Mata pelajaran wajib diisi';
    if (!form.deadline) newErrors.deadline = 'Deadline wajib diisi';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingId) {
      updateTask(editingId, form);
      setEditingId(null);
    } else {
      addTask(form);
    }
    setForm(emptyForm);
    setErrors({});
  };

  const handleEdit = (task) => {
    setForm({
      judul: task.judul,
      mataPelajaran: task.mataPelajaran,
      deadline: task.deadline,
      prioritas: task.prioritas,
      status: task.status,
      catatan: task.catatan || '',
    });
    setEditingId(task.id);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Tugas</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-8 max-w-lg">
        <h2 className="font-semibold mb-3">{editingId ? 'Edit Tugas' : 'Tambah Tugas Baru'}</h2>

        <div className="mb-3">
          <label className="block text-sm mb-1">Judul</label>
          <input
            name="judul"
            value={form.judul}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="Contoh: Kerjakan soal integral"
          />
          {errors.judul && <p className="text-red-600 text-sm mt-1">{errors.judul}</p>}
        </div>

        <div className="mb-3">
          <label className="block text-sm mb-1">Mata Pelajaran</label>
          <input
            name="mataPelajaran"
            value={form.mataPelajaran}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="Contoh: Matematika"
          />
          {errors.mataPelajaran && <p className="text-red-600 text-sm mt-1">{errors.mataPelajaran}</p>}
        </div>

        <div className="mb-3">
          <label className="block text-sm mb-1">Deadline</label>
          <input
            type="date"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
          {errors.deadline && <p className="text-red-600 text-sm mt-1">{errors.deadline}</p>}
        </div>

        <div className="mb-3">
          <label className="block text-sm mb-1">Prioritas</label>
          <select
            name="prioritas"
            value={form.prioritas}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="Tinggi">Tinggi</option>
            <option value="Sedang">Sedang</option>
            <option value="Rendah">Rendah</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="block text-sm mb-1">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="Belum">Belum</option>
            <option value="Sedang">Sedang</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-1">Catatan (opsional)</label>
          <textarea
            name="catatan"
            value={form.catatan}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            rows="2"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-red-600 text-white px-6 py-2.5 rounded-lg font-medium shadow hover:shadow-lg transition"
          >
            {editingId ? 'Simpan Perubahan' : 'Tambah Tugas'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      {/* Daftar Tugas */}
      <h2 className="font-semibold mb-3">Daftar Tugas ({tasks.length})</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500">Belum ada tugas. Tambahkan di form di atas.</p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="bg-white p-4 rounded shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-medium">{task.judul}</p>
                <p className="text-sm text-gray-600">{task.mataPelajaran} • Deadline: {task.deadline}</p>
                <div className="mt-1 flex gap-2 items-center">
                  <PriorityBadge prioritas={task.prioritas} />
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">{task.status}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(task)}
                  className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}