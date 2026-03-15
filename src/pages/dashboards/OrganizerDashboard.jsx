import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getOrganizerEvents, deleteEvent } from '../../services/events';
import { PlusCircle, Calendar, Users, MapPin, Edit, Trash2, Activity, AlertCircle } from 'lucide-react';
import { formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

const OrganizerDashboard = () => {
  const { currentUser, userData } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      fetchMyEvents();
    }
  }, [currentUser]);

  const fetchMyEvents = async () => {
    try {
      const myEvents = await getOrganizerEvents(currentUser.uid);
      setEvents(myEvents);
    } catch (error) {
      toast.error('Failed to fetch your events');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (eventId, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`)) {
      try {
        await deleteEvent(eventId);
        toast.success('Event deleted successfully');
        setEvents(events.filter(e => e.id !== eventId));
      } catch (error) {
        toast.error('Failed to delete event');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Calculate stats
  const totalEvents = events.length;
  const totalParticipants = events.reduce((sum, event) => sum + (event.participantsCount || 0), 0);
  const upcomingEvents = events.filter(e => e.status !== 'completed').length;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Organizer Dashboard</h1>
          <p className="text-secondary-500 mt-1">Manage your events and track participants.</p>
        </div>
        <Link to="/organizer/create-event" className="btn-primary flex items-center gap-2">
          <PlusCircle size={18} />
          Create Event
        </Link>
      </div>

      {userData?.status === 'pending' && (
        <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-4">
          <div className="p-2 bg-yellow-100 rounded-full text-yellow-600">
            <AlertCircle size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-yellow-800">Account Pending Approval</h3>
            <p className="text-sm text-yellow-700 mt-1">Your organizer account is awaiting admin approval. Some features may be restricted until approved.</p>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <div className="bg-white overflow-hidden shadow-soft rounded-xl border border-secondary-100 p-5 flex items-center gap-4">
          <div className="p-3 rounded-full bg-primary-100 text-primary-600">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-secondary-500 truncate">Total Events</p>
            <p className="mt-1 text-2xl font-semibold text-secondary-900">{totalEvents}</p>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow-soft rounded-xl border border-secondary-100 p-5 flex items-center gap-4">
          <div className="p-3 rounded-full bg-green-100 text-green-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-secondary-500 truncate">Total Participants</p>
            <p className="mt-1 text-2xl font-semibold text-secondary-900">{totalParticipants}</p>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-soft rounded-xl border border-secondary-100 p-5 flex items-center gap-4">
          <div className="p-3 rounded-full bg-blue-100 text-blue-600">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-secondary-500 truncate">Upcoming Events</p>
            <p className="mt-1 text-2xl font-semibold text-secondary-900">{upcomingEvents}</p>
          </div>
        </div>
      </div>

      {/* Events List */}
      <h2 className="text-xl font-bold text-secondary-900 mb-4">Your Events</h2>
      
      {events.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-secondary-100 border-dashed">
          <Calendar className="mx-auto h-12 w-12 text-secondary-300 mb-4" />
          <h3 className="text-lg font-medium text-secondary-900">No events yet</h3>
          <p className="mt-1 text-sm text-secondary-500 mb-6">Get started by creating your first event.</p>
          <Link to="/organizer/create-event" className="btn-primary inline-flex items-center gap-2">
            <PlusCircle size={18} />
            Create Event
          </Link>
        </div>
      ) : (
        <div className="bg-white shadow-soft rounded-xl border border-secondary-100 overflow-hidden">
          <ul className="divide-y divide-secondary-100">
            {events.map((event) => (
              <li key={event.id} className="p-4 sm:p-6 hover:bg-secondary-50 transition-colors">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="hidden sm:block h-16 w-16 rounded-lg bg-secondary-200 overflow-hidden shrink-0">
                      {event.posterUrl ? (
                         <img src={event.posterUrl} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-secondary-400">
                          <Calendar size={24} />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900 truncate">{event.title}</h3>
                      <div className="mt-1 flex items-center gap-4 text-sm text-secondary-500">
                        <span className="flex items-center gap-1.5"><Calendar size={14} /> {formatDate(event.date)}</span>
                        <span className="flex items-center gap-1.5 hidden sm:flex"><MapPin size={14} /> <span className="truncate max-w-[150px]">{event.venue}</span></span>
                        <span className="flex items-center gap-1.5 text-primary-600 font-medium"><Users size={14} /> {event.participantsCount || 0}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium mr-2
                      ${event.status === 'upcoming' ? 'bg-blue-100 text-blue-800' : 
                        event.status === 'ongoing' ? 'bg-green-100 text-green-800' : 
                        'bg-secondary-100 text-secondary-800'}
                    `}>
                      {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                    </span>
                    <Link 
                      to={`/organizer/events/${event.id}/participants`}
                      className="p-2 text-secondary-400 hover:text-blue-600 transition-colors" 
                      title="View Participants"
                    >
                      <Users size={18} />
                    </Link>
                    <button className="p-2 text-secondary-400 hover:text-primary-600 transition-colors" title="Edit Event">
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(event.id, event.title)}
                      className="p-2 text-secondary-400 hover:text-red-600 transition-colors" 
                      title="Delete Event"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default OrganizerDashboard;
