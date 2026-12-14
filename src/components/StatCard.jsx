export default function StatCard({ title, value, color = 'blue' }) {
  const styles = {
    blue: 'from-blue-600 to-blue-800',
    green: 'from-emerald-600 to-emerald-800',
    red: 'from-red-600 to-red-800',
  };

  return (
    <div className={`bg-gradient-to-br ${styles[color] || styles.blue} text-white p-6 rounded-2xl shadow-xl text-center transform hover:scale-105 transition`}>
      <p className="text-sm opacity-90 font-medium">{title}</p>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}