export default function PriorityBadge({ prioritas }) {
  const colors = {
    Tinggi: 'bg-red-100 text-red-800',
    Sedang: 'bg-yellow-100 text-yellow-800',
    Rendah: 'bg-green-100 text-green-800',
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${colors[prioritas] || 'bg-gray-100'}`}>
      {prioritas}
    </span>
  );
}