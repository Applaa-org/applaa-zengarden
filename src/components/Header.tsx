import { Link } from '@tanstack/react-router';
import { Leaf, Flower2, Info, Home, Wind } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-emerald-100 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Leaf className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-emerald-700 to-teal-800 bg-clip-text text-transparent">
            ZenGarden
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/" icon={<Home className="w-4 h-4" />} label="Home" />
          <NavLink to="/garden" icon={<Wind className="w-4 h-4" />} label="The Garden" />
          <NavLink to="/plants" icon={<Flower2 className="w-4 h-4" />} label="Plants" />
          <NavLink to="/about" icon={<Info className="w-4 h-4" />} label="About" />
        </nav>

        <div className="md:hidden">
          {/* Mobile menu could go here, but keeping it simple for now */}
          <button className="p-2 text-emerald-700">
            <Leaf className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center space-x-1.5 text-sm font-medium text-emerald-800/70 hover:text-emerald-600 transition-colors relative group"
      )}
      activeProps={{ className: "text-emerald-600" }}
    >
      {icon}
      <span>{label}</span>
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}