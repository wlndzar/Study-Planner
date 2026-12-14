export default function EmptyState({ message = 'Tidak ada data' }) {
  return (
    <div className="text-center py-10 text-gray-500">
      <p className="text-lg">{message}</p>
    </div>
  );
}