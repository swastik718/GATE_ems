import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllEvents } from '../services/events';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { formatDate, formatTime } from '../utils/format';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const PublicEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const allEvents = await getAllEvents();
      // Filter out completed events to show upcoming events only
      setEvents(allEvents.filter(e => e.status !== 'completed'));
    } catch (error) {
      console.error('Failed to load events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterClick = () => {
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-12 max-w-7xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-secondary-900 sm:text-5xl">Explore Events</h1>
          <p className="text-secondary-500 mt-4 text-xl max-w-2xl mx-auto">
            Discover upcoming tech talks, hackathons, and cultural fests. Sign in to reserve your spot!
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-secondary-100 shadow-soft max-w-2xl mx-auto">
            <Calendar className="mx-auto h-16 w-16 text-secondary-300 mb-4" />
            <h3 className="text-xl font-medium text-secondary-900">No events found</h3>
            <p className="mt-2 text-secondary-500">There are no upcoming events at the moment. Check back later!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="card group flex flex-col h-full hover:shadow-premium transition-shadow duration-300">
                <div className="relative h-56 bg-secondary-200 overflow-hidden">
                  {event.posterUrl ? (
                    <img src={event.posterUrl} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-secondary-400">
                      <Calendar size={64} />
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-primary-700 shadow-sm uppercase tracking-wider">
                    {event.category}
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-secondary-900 mb-3 line-clamp-2 leading-tight">{event.title}</h3>
                  
                  <div className="space-y-3 mb-6 text-sm text-secondary-600 font-medium">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
                        <Calendar size={18} />
                      </div>
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
                        <Clock size={18} />
                      </div>
                      <span>{formatTime(event.time)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
                        <MapPin size={18} />
                      </div>
                      <span className="truncate">{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
                        <Users size={18} />
                      </div>
                      <span>{event.participantsCount || 0} / {event.maxParticipants || 'Unlimited'} joined</span>
                    </div>
                  </div>
                  
                  <p className="text-secondary-500 line-clamp-3 mb-8 flex-1 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <button 
                    onClick={handleRegisterClick}
                    className="btn-primary w-full mt-auto py-3 text-base font-semibold"
                  >
                    Log In to Register
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default PublicEvents;
