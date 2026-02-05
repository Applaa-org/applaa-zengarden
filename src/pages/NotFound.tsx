import { useLocation, Link } from "@tanstack/react-router";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50">
      <div className="text-center p-8 bg-white rounded-3xl shadow-xl border border-emerald-100">
        <h1 className="text-6xl font-bold text-emerald-950 mb-4">404</h1>
        <p className="text-xl text-emerald-800/70 mb-8">Oops! This path leads away from the garden.</p>
        <Link 
          to="/" 
          className="inline-flex items-center justify-center px-8 py-3 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
        >
          Return to Sanctuary
        </Link>
      </div>
    </div>
  );
};

export default NotFound;