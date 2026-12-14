import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-blue-800 to-red-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <Link to="/" className="flex items-center gap-3">
         <img
         src="/logo.png"
         alt="Logo Sekolah"
         className="h-10 w-10 rounded-full object-cover border-2 border-white shadow"
         />
        <span className="text-2xl font-bold tracking-wide">Study Planner</span>
        </Link>
        <div className="flex flex-wrap gap-6 text-sm font-medium">
          {[
            { to: '/', label: 'Dashboard' },
            { to: '/explore', label: 'Explore' },
            { to: '/manage', label: 'Manage' },
            { to: '/about', label: 'About' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`pb-1 border-b-2 transition ${
                isActive(item.to)
                  ? 'border-yellow-300 text-yellow-300'
                  : 'border-transparent hover:border-white/50'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}