import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEventParticipants, getEventDetails } from '../../services/events';
import { format } from 'date-fns';
import { Users, CheckCircle, XCircle, Download, ChevronLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const EventParticipants = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [eventId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [eventData, participantsData] = await Promise.all([
        getEventDetails(eventId),
        getEventParticipants(eventId)
      ]);
      setEvent(eventData);
      setParticipants(participantsData);
    } catch (error) {
      toast.error('Failed to load participants');
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    if (participants.length === 0) return;
    
    const headers = ['Name', 'Email', 'Department', 'Registered At', 'Attended', 'Attendance Time'];
    const csvData = participants.map(p => [
      p.name,
      p.email,
      p.department,
      format(new Date(p.registeredAt), 'yyyy-MM-dd HH:mm'),
      p.attended ? 'Yes' : 'No',
      p.attendedAt ? format(new Date(p.attendedAt), 'yyyy-MM-dd HH:mm') : 'N/A'
    ]);
    
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `"${cell || ''}"`).join(','))
    ].join('\\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${event?.title || 'Event'}_Participants.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const attendedCount = participants.filter(p => p.attended).length;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Link 
            to="/organizer/dashboard"
            className="p-2 bg-white rounded-full border border-secondary-200 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          >
            <ChevronLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 truncate max-w-lg">{event?.title || 'Event'} Participants</h1>
            <p className="text-secondary-500 mt-1">Manage and export attendee information.</p>
          </div>
        </div>
        <button 
          onClick={exportToCSV}
          disabled={participants.length === 0}
          className="btn-secondary flex items-center gap-2"
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-soft border border-secondary-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-secondary-500 font-medium">Total Registered</p>
            <p className="text-2xl font-bold text-secondary-900">{participants.length}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-soft border border-secondary-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-full">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-secondary-500 font-medium">Total Attended</p>
            <p className="text-2xl font-bold text-secondary-900">{attendedCount}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-soft border border-secondary-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200">
            <thead className="bg-secondary-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Participant
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Department
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Registered On
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-secondary-100">
              {participants.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-secondary-500 text-sm">
                    No participants have registered for this event yet.
                  </td>
                </tr>
              ) : (
                participants.map((person) => (
                  <tr key={person.id} className="hover:bg-secondary-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                          {person.name.charAt(0)}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-secondary-900">{person.name}</div>
                          <div className="text-sm text-secondary-500">{person.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-500">
                      {person.department}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-500">
                      {format(new Date(person.registeredAt), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {person.attended ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircle size={12} className="mr-1" /> Attended
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          <XCircle size={12} className="mr-1 text-gray-500" /> Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EventParticipants;
