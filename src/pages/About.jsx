export default function About() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8 border border-blue-100">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-red-600 bg-clip-text text-transparent mb-6">
          About Study Planner
        </h1>

        <p className="mb-4 text-gray-700 leading-relaxed">
          Study Planner adalah aplikasi sederhana untuk membantu siswa merencanakan dan mengelola tugas belajar sehari-hari.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 my-6">
          <div className="bg-blue-50 p-4 rounded-xl">
            <h2 className="font-semibold text-blue-800 mb-2">Fitur Utama</h2>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Dashboard dengan statistik & grafik</li>
              <li>Pencarian dan filter tugas</li>
              <li>CRUD tugas lengkap</li>
              <li>Penyimpanan di localStorage</li>
            </ul>
          </div>
          <div className="bg-red-50 p-4 rounded-xl">
            <h2 className="font-semibold text-red-800 mb-2">Fitur Unik</h2>
            <p className="text-sm text-gray-700">
              <strong>Tandai Prioritas</strong> — Setiap tugas bisa ditandai Tinggi, Sedang, atau Rendah agar lebih mudah menentukan mana yang harus dikerjakan lebih dulu.
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-6">
          Dibuat sebagai tugas React pemula. Data hanya tersimpan di browser kamu (localStorage) dan tidak dikirim ke server mana pun.
        </p>
      </div>
    </div>
  );
}