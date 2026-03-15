import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getUserRegistrations, getEventDetails } from '../../services/events';
import { format } from 'date-fns';
import QRCodeModule from 'react-qr-code';
const QRCode = QRCodeModule.default || QRCodeModule;
import { generateCertificate } from '../../utils/pdfGenerator';
import { Ticket, Calendar, Clock, MapPin, CheckCircle, Award } from 'lucide-react';
import toast from 'react-hot-toast';

const MyRegistrations = () => {
  const { currentUser } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const userRegs = await getUserRegistrations(currentUser.uid);
      
      // Fetch related event details for each registration
      const regsWithEvents = await Promise.all(userRegs.map(async (reg) => {
        const eventInfo = await getEventDetails(reg.eventId);
        return { ...reg, event: eventInfo };
      }));
      
      // Sort by date descending
      regsWithEvents.sort((a, b) => new Date(b.registeredAt) - new Date(a.registeredAt));
      setRegistrations(regsWithEvents);
    } catch (error) {
      toast.error('Failed to load your registrations');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCertificate = async (registration) => {
    try {
      toast.success('Generating certificate, please wait...');
      await generateCertificate(registration, registration.event);
      toast.success('Certificate downloaded successfully!');
    } catch (error) {
      toast.error('Failed to generate certificate');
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
        <h1 className="text-2xl font-bold text-secondary-900">My Registrations</h1>
        <p className="text-secondary-500 mt-1">View your event tickets and download certificates for attended events.</p>
      </div>

      {registrations.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-secondary-100 border-dashed">
          <Ticket className="mx-auto h-12 w-12 text-secondary-300 mb-4" />
          <h3 className="text-lg font-medium text-secondary-900">No registrations found</h3>
          <p className="mt-1 text-sm text-secondary-500">You haven't registered for any events yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {registrations.map((reg) => (
            <div key={reg.id} className="bg-white rounded-xl shadow-soft border border-secondary-100 overflow-hidden flex flex-col md:flex-row">
              {/* Event Info */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-secondary-900">{reg.event?.title || 'Unknown Event'}</h3>
                    <span className={`px-3 py-1 bg-secondary-100 text-secondary-800 text-xs font-semibold rounded-full ${reg.attended ? 'bg-green-100 text-green-800 border border-green-200' : ''}`}>
                      {reg.attended ? 'Attended' : 'Registered'}
                    </span>
                  </div>
                  
                  {reg.event && (
                    <div className="space-y-2 text-sm text-secondary-600 mb-6">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-primary-500 shrinks-0" />
                        <span>{reg.event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-primary-500 shrinks-0" />
                        <span>{reg.event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-primary-500 shrinks-0" />
                        <span>{reg.event.venue}</span>
                      </div>
                    </div>
                  )}
                  
                  <p className="text-xs text-secondary-400">
                    Registered on: {format(new Date(reg.registeredAt), 'PPP')}
                  </p>
                </div>
                
                {reg.attended && (
                  <div className="mt-6 pt-6 border-t border-secondary-100">
                    <button 
                      onClick={() => handleDownloadCertificate(reg)}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 transition-colors"
                    >
                      <Award className="mr-2 h-4 w-4" /> Download Certificate
                    </button>
                  </div>
                )}
              </div>

              {/* QR Code Section */}
              <div className="bg-secondary-50 p-6 md:w-64 shrink-0 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-secondary-100 border-dashed">
                <p className="text-sm font-semibold text-secondary-700 mb-4 uppercase tracking-wider text-center">Entry Ticket</p>
                <div className="bg-white p-3 rounded-lg shadow-sm border border-secondary-200 mb-4">
                  <QRCode 
                    value={reg.qrCode} 
                    size={120}
                    level="H"
                    className="mx-auto"
                  />
                </div>
                {reg.attended ? (
                  <div className="flex items-center text-green-600 text-sm font-medium">
                    <CheckCircle size={16} className="mr-1.5" /> Scanned
                  </div>
                ) : (
                  <p className="text-xs text-secondary-500 text-center">Show this QR code at the venue entrance</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRegistrations;
