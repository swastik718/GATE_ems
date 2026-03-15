import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getAllEvents, deleteEvent } from '../../services/events';
import { getAllUsers, updateUserStatus } from '../../services/users';
import { BarChart, Users, Calendar, ShieldCheck, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [allEvents, allUsers] = await Promise.all([
        getAllEvents(),
        getAllUsers()
      ]);
      setEvents(allEvents);
      setUsers(allUsers);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId, title) => {
    if (window.confirm(`Are you sure you want to delete event "${title}"?`)) {
      try {
        await deleteEvent(eventId);
        toast.success('Event deleted');
        setEvents(events.filter(e => e.id !== eventId));
      } catch (error) {
        toast.error('Failed to delete event');
      }
    }
  };

  const handleApproveOrganizer = async (userId) => {
    try {
      await updateUserStatus(userId, { status: 'active' });
      toast.success('Organizer approved');
      setUsers(users.map(u => u.id === userId ? { ...u, status: 'active' } : u));
    } catch (error) {
      toast.error('Failed to approve organizer');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const organizers = users.filter(u => u.role === 'organizer');
  const students = users.filter(u => u.role === 'student');
  const pendingOrganizers = organizers.filter(u => u.status === 'pending');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Admin Overview</h1>
        <p className="text-secondary-500 mt-1">System wide analytics and management.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow-soft rounded-xl border border-secondary-100 p-5 flex items-center gap-4">
          <div className="p-3 rounded-full bg-blue-100 text-blue-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-secondary-500 truncate">Total Students</p>
            <p className="mt-1 text-2xl font-semibold text-secondary-900">{students.length}</p>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-soft rounded-xl border border-secondary-100 p-5 flex items-center gap-4">
          <div className="p-3 rounded-full bg-indigo-100 text-indigo-600">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-secondary-500 truncate">Organizers</p>
            <p className="mt-1 text-2xl font-semibold text-secondary-900">{organizers.length}</p>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-soft rounded-xl border border-secondary-100 p-5 flex items-center gap-4">
          <div className="p-3 rounded-full bg-green-100 text-green-600">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-secondary-500 truncate">Total Events</p>
            <p className="mt-1 text-2xl font-semibold text-secondary-900">{events.length}</p>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-soft rounded-xl border border-yellow-100 p-5 flex items-center gap-4">
          <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-secondary-500 truncate">Pending Approvals</p>
            <p className="mt-1 text-2xl font-semibold text-secondary-900">{pendingOrganizers.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Events List */}
        <div className="bg-white shadow-soft rounded-xl border border-secondary-100 overflow-hidden">
          <div className="p-5 border-b border-secondary-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-secondary-900 pr-2">All Events</h2>
            <span className="text-xs font-semibold bg-secondary-100 text-secondary-600 px-2 py-1 rounded-full">{events.length}</span>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {events.length === 0 ? (
              <p className="p-6 text-center text-sm text-secondary-500">No events found.</p>
            ) : (
              <ul className="divide-y divide-secondary-100">
                {events.map(event => (
                  <li key={event.id} className="p-4 hover:bg-secondary-50 transition-colors flex justify-between items-center text-sm">
                    <div className="min-w-0 pr-4">
                      <p className="font-semibold text-secondary-900 truncate">{event.title}</p>
                      <p className="text-secondary-500 truncate">{formatDate(event.date)} &bull; {event.category}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteEvent(event.id, event.title)}
                      className="p-1.5 text-secondary-400 hover:text-red-500 shrink-0"
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Pending Organizers & Recent Users */}
        <div className="bg-white shadow-soft rounded-xl border border-secondary-100 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-secondary-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-secondary-900 pr-2">Organizer Approvals</h2>
            {pendingOrganizers.length > 0 && (
              <span className="text-xs font-semibold bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">{pendingOrganizers.length} Pending</span>
            )}
          </div>
          <div className="flex-1 overflow-y-auto max-h-96">
            {pendingOrganizers.length === 0 ? (
              <p className="p-6 text-center text-sm text-secondary-500">No organizers awaiting approval.</p>
            ) : (
              <ul className="divide-y divide-secondary-100">
                {pendingOrganizers.map(user => (
                  <li key={user.id} className="p-4 hover:bg-secondary-50 transition-colors flex justify-between items-center text-sm">
                    <div className="min-w-0 pr-4">
                      <p className="font-semibold text-secondary-900 truncate">{user.name}</p>
                      <p className="text-secondary-500 truncate">{user.email} &bull; {user.department}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button 
                        onClick={() => handleApproveOrganizer(user.id)}
                        className="text-green-600 hover:text-green-800 p-1 bg-green-50 hover:bg-green-100 rounded-md transition-colors"
                        title="Approve"
                      >
                        <CheckCircle size={18} />
                      </button>
                      <button 
                         className="text-red-600 hover:text-red-800 p-1 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
                         title="Reject"
                      >
                        <XCircle size={18} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            
            <div className="p-4 bg-secondary-50 border-y border-secondary-100 flex justify-between items-center">
              <h3 className="text-xs font-semibold text-secondary-500 uppercase tracking-wider">Recently Joined Students</h3>
              <Link to="/admin/participants" className="text-xs font-medium text-primary-600 hover:text-primary-700">View All</Link>
            </div>
            <ul className="divide-y divide-secondary-100">
              {students.slice(0, 5).map(user => (
                <li key={user.id} className="p-4 hover:bg-white text-sm flex gap-3 items-center">
                  <div className="h-8 w-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-secondary-900 truncate">{user.name}</p>
                    <p className="text-xs text-secondary-500 truncate">{user.department}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
