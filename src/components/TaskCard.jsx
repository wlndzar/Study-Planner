import { Link } from 'react-router-dom';
import PriorityBadge from './PriorityBadge';

export default function TaskCard({ task }) {
  return (
    <Link
      to={`/explore/${task.id}`}
      className="group bg-white rounded-2xl shadow-md hover:shadow-2xl border border-gray-100 hover:border-blue-200 transition-all duration-300 overflow-hidden block"
    >
      <div className="p-5">
        <div className="flex justify-between items-start gap-3">
          <h3 className="font-semibold text-lg text-gray-800 group-hover:text-blue-700 transition">
            {task.judul}
          </h3>
          <PriorityBadge prioritas={task.prioritas} />
        </div>

        <p className="text-sm text-gray-500 mt-1">{task.mataPelajaran}</p>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-gray-600">
            Deadline: <span className="font-medium">{task.deadline}</span>
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            task.status === 'Selesai' 
              ? 'bg-green-100 text-green-700' 
              : task.status === 'Sedang' 
              ? 'bg-yellow-100 text-yellow-700' 
              : 'bg-gray-100 text-gray-600'
          }`}>
            {task.status}
          </span>
        </div>
      </div>

      <div className="h-1 bg-gradient-to-r from-blue-500 to-red-500 opacity-0 group-hover:opacity-100 transition" />
    </Link>
  );
}