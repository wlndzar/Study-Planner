import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-4xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-xl mb-4">Halaman tidak ditemukan</p>
      <Link to="/" className="text-indigo-600 hover:underline text-lg">
        Kembali ke Dashboard
      </Link>
    </div>
  );
}