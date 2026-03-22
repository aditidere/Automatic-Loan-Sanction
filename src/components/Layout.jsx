import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen bg-navy-900 text-white font-inter selection:bg-gold-500 selection:text-navy-900">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
