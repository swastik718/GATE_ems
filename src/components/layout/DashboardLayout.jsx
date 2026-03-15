import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { ROLES } from '../../utils/constants';
import { 
  Users, Calendar, PlusCircle, Settings, ClipboardList, 
  Award, Bell, BarChart, Menu, X 
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const DashboardLayout = () => {
  const { userData } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dynamic sidebar links based on role
  const getSidebarLinks = () => {
    const role = userData?.role;
    if (role === ROLES.ADMIN) {
      return [
        { name: 'Overview', path: '/admin/dashboard', icon: BarChart },
        { name: 'Manage Users', path: '/admin/users', icon: Users },
        { name: 'Manage Events', path: '/admin/events', icon: Calendar },
        { name: 'Settings', path: '/admin/settings', icon: Settings },
      ];
    } else if (role === ROLES.ORGANIZER) {
      return [
        { name: 'My Events', path: '/organizer/dashboard', icon: Calendar },
        { name: 'Create Event', path: '/organizer/create-event', icon: PlusCircle },
        { name: 'Participants', path: '/organizer/participants', icon: Users },
        { name: 'Scan QR', path: '/organizer/scan', icon: ClipboardList },
      ];
    } else {
      // Student
      return [
        { name: 'Browse Events', path: '/student/dashboard', icon: Calendar },
        { name: 'My Registrations', path: '/student/registrations', icon: ClipboardList },
        { name: 'Certificates', path: '/student/certificates', icon: Award },
        { name: 'Notifications', path: '/student/notifications', icon: Bell },
      ];
    }
  };

  const links = getSidebarLinks();

  return (
    <div className="min-h-screen flex flex-col bg-secondary-50">
      <Navbar />
      
      <div className="flex-1 max-w-7xl w-full mx-auto sm:px-6 lg:px-8 flex overflow-hidden pt-6 pb-12">
        {/* Mobile sidebar toggle */}
        <div className="lg:hidden absolute top-20 left-4 z-20">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 bg-white rounded-md shadow-sm border border-secondary-200 text-secondary-600"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* Sidebar */}
        <div className={`
          fixed inset-y-0 left-0 z-10 w-64 bg-white border-r border-secondary-100 transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 pt-20 lg:pt-0 pb-4 flex flex-col shadow-lg lg:shadow-none lg:rounded-xl lg:mr-6 lg:h-[calc(100vh-8rem)]
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          {sidebarOpen && (
            <button 
              className="absolute top-4 right-4 lg:hidden text-secondary-500"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={20} />
            </button>
          )}

          <div className="px-6 pb-4 border-b border-secondary-100 mt-2 lg:mt-6 text-center">
            <div className="h-16 w-16 rounded-full bg-primary-100 mx-auto flex items-center justify-center text-primary-700 text-2xl font-bold mb-3 shadow-sm border border-primary-200">
              {userData?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <h2 className="text-lg font-semibold text-secondary-900 truncate">{userData?.name || 'User'}</h2>
            <p className="text-sm text-secondary-500 capitalize">{userData?.role || 'Student'}</p>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                    isActive 
                      ? 'bg-primary-50 text-primary-700' 
                      : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-primary-600' : 'text-secondary-400'} />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 w-full bg-white lg:rounded-xl shadow-sm border border-secondary-100 overflow-y-auto min-h-[calc(100vh-8rem)]">
          <div className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-secondary-900 bg-opacity-20 z-0 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default DashboardLayout;
