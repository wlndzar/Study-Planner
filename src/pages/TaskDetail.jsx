import { useParams, Link } from 'react-router-dom';
import useTasks from '../hooks/useTasks';
import PriorityBadge from '../components/PriorityBadge';

export default function TaskDetail() {
  const { id } = useParams();
  const { tasks } = useTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div className="p-6">
        <p className="text-red-600 mb-4">Tugas tidak ditemukan.</p>
        <Link to="/explore" className="text-indigo-600 hover:underline">
          ← Kembali ke Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">{task.judul}</h1>
      <div className="bg-white p-4 rounded-lg shadow space-y-2">
        <p><span className="font-medium">Mata Pelajaran:</span> {task.mataPelajaran}</p>
        <p><span className="font-medium">Deadline:</span> {task.deadline}</p>
        <p className="flex items-center gap-2">
          <span className="font-medium">Prioritas:</span> <PriorityBadge prioritas={task.prioritas} />
        </p>
        <p><span className="font-medium">Status:</span> {task.status}</p>
        {task.catatan && (
          <p><span className="font-medium">Catatan:</span> {task.catatan}</p>
        )}
      </div>
      <Link to="/explore" className="inline-block mt-4 text-indigo-600 hover:underline">
        ← Kembali ke Explore
      </Link>
    </div>
  );
}