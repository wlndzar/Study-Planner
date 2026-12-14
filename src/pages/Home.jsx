import { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import useTasks from '../hooks/useTasks';
import StatCard from '../components/StatCard';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Home() {
  const { tasks } = useTasks();
  const [tip, setTip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tip belajar (baca-saja)
  useEffect(() => {
    const fetchTip = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('https://api.quotable.io/random?tags=education|wisdom');
        if (!res.ok) throw new Error('Gagal mengambil tip');
        const data = await res.json();
        setTip(data.content);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTip();
  }, []);

  const total = tasks.length;
  const selesai = tasks.filter((t) => t.status === 'Selesai').length;
  const tinggi = tasks.filter((t) => t.prioritas === 'Tinggi').length;

  const chartData = {
    labels: ['Tinggi', 'Sedang', 'Rendah'],
    datasets: [
      {
        label: 'Jumlah Tugas',
        data: [
          tasks.filter((t) => t.prioritas === 'Tinggi').length,
          tasks.filter((t) => t.prioritas === 'Sedang').length,
          tasks.filter((t) => t.prioritas === 'Rendah').length,
        ],
        backgroundColor: ['#ef4444', '#eab308', '#22c55e'],
      },
    ],
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* 3 Kartu Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard title="Total Tugas" value={total} color="blue" />
        <StatCard title="Selesai" value={selesai} color="green" />
        <StatCard title="Prioritas Tinggi" value={tinggi} color="red" />
      </div>

      {/* Grafik */}
      <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-xl mb-8 max-w-lg border border-blue-100">
        <h2 className="font-semibold mb-4 text-blue-900">Tugas berdasarkan Prioritas</h2>
        <Bar data={chartData} />
      </div>

      {/* Tip dari API */}
      <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-xl max-w-lg border border-blue-100">
        <h3 className="font-semibold mb-2">Tip Belajar Hari Ini</h3>
        {loading && <p className="text-gray-500">Memuat tip...</p>}
        {error && <p className="text-red-600">Error: {error}</p>}
        {tip && !loading && <p className="italic">"{tip}"</p>}
      </div>
    </div>
  );
}