import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getAllEvents, registerForEvent } from '../../services/events';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { formatDate, formatTime } from '../../utils/format';
import toast from 'react-hot-toast';

const StudentDashboard = () => {
  const { currentUser, userData } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [registeringId, setRegisteringId] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const allEvents = await getAllEvents();
      // Filter out completed events if needed, for now show all upcoming
      setEvents(allEvents.filter(e => e.status !== 'completed'));
    } catch (error) {
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (event) => {
    if (!currentUser) return;
    
    try {
      setRegisteringId(event.id);
      
      const userDetails = {
        name: userData?.name || 'Unknown',
        email: currentUser.email,
        department: userData?.department || 'N/A'
      };
      
      await registerForEvent(event.id, currentUser.uid, userDetails);
      toast.success('Successfully registered for ' + event.title);
      // Optional: Refresh events to update participant count
      fetchEvents();
    } catch (error) {
      toast.error(error.message || 'Failed to register');
    } finally {
      setRegisteringId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary-900">Discover Events</h1>
        <p className="text-secondary-500 mt-1">Browse and register for upcoming events across the campus.</p>
      </div>

      {events.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-secondary-100 border-dashed">
          <Calendar className="mx-auto h-12 w-12 text-secondary-300 mb-4" />
          <h3 className="text-lg font-medium text-secondary-900">No events found</h3>
          <p className="mt-1 text-sm text-secondary-500">There are no upcoming events at the moment. Check back later!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event.id} className="card group flex flex-col h-full">
              <div className="relative h-48 bg-secondary-200 overflow-hidden">
                {event.posterUrl ? (
                  <img src={event.posterUrl} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-secondary-400">
                    <Calendar size={48} />
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-700 shadow-sm">
                  {event.category}
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-secondary-900 mb-2 line-clamp-2">{event.title}</h3>
                
                <div className="space-y-2 mb-4 text-sm text-secondary-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-primary-500 shrinks-0" />
                    <span>{formatDate(event.date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-primary-500 shrinks-0" />
                    <span>{formatTime(event.time)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary-500 shrinks-0" />
                    <span className="truncate">{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-primary-500 shrinks-0" />
                    <span>{event.participantsCount || 0} / {event.maxParticipants || 'Unlimited'} joined</span>
                  </div>
                </div>
                
                <p className="text-sm text-secondary-500 line-clamp-2 mb-6 flex-1">
                  {event.description}
                </p>
                
                <button 
                  onClick={() => handleRegister(event)}
                  disabled={registeringId === event.id || (event.maxParticipants && event.participantsCount >= event.maxParticipants)}
                  className="btn-primary w-full mt-auto"
                >
                  {registeringId === event.id ? 'Registering...' : 
                    (event.maxParticipants && event.participantsCount >= event.maxParticipants) ? 'Event Full' : 'Register Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
