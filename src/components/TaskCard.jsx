import { Link } from 'react-router-dom';
import PriorityBadge from './PriorityBadge';

export default function TaskCard({ task }) {
  return (
    <Link
      to={`/explore/${task.id}`}
      className="bg-white p-4 rounded-lg shadow hover:shadow-md transition block"
    >
      <p className="font-medium text-lg">{task.judul}</p>
      <p className="text-sm text-gray-600 mt-1">{task.mataPelajaran}</p>
      <p className="text-sm text-gray-500">Deadline: {task.deadline}</p>
      <div className="mt-2 flex gap-2">
        <PriorityBadge prioritas={task.prioritas} />
        <span className="text-xs bg-gray-100 px-2 py-1 rounded">{task.status}</span>
      </div>
    </Link>
  );
}