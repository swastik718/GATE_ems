import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { createEvent } from '../../services/events';
import { EVENT_CATEGORIES } from '../../utils/constants';
import { Calendar, Clock, MapPin, Users, Type, Image as ImageIcon, FileText, ChevronLeft, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateEvent = () => {
  const { currentUser, userData } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    category: EVENT_CATEGORIES[0],
    maxParticipants: ''
  });
  
  const [poster, setPoster] = useState(null);
  const [posterPreview, setPosterPreview] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB Limit
        toast.error('Image size should be less than 5MB');
        return;
      }
      setPoster(file);
      setPosterPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Approval check temporarily removed to allow all organizers to publish
    // if (userData?.status === 'pending') {
    //   toast.error('Your account is pending approval. You cannot create events yet.');
    //   return;
    // }

    try {
      setLoading(true);
      
      const eventData = {
        ...formData,
        organizerId: currentUser.uid,
        organizerName: userData?.name || 'Unknown',
        maxParticipants: formData.maxParticipants ? parseInt(formData.maxParticipants) : null
      };
      
      await createEvent(eventData, poster);
      toast.success('Event created successfully!');
      navigate('/organizer/dashboard');
    } catch (error) {
      console.error(error);
      toast.error('Failed to create event. ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 bg-white rounded-full border border-secondary-200 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Create New Event</h1>
          <p className="text-secondary-500 mt-1">Fill in the details to publish a new event on the portal.</p>
        </div>
      </div>

      <div className="bg-white shadow-soft rounded-xl border border-secondary-100 p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 mb-1">Event Title *</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Type className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                  placeholder="E.g., TechNova Hackathon 2026"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">Date *</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">Time *</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Clock className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="input-field mb-0 py-2.5"
              >
                {EVENT_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">Max Participants (Optional)</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Users className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="number"
                  name="maxParticipants"
                  value={formData.maxParticipants}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                  placeholder="Leave empty for unlimited"
                  min="1"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 mb-1">Venue *</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="text"
                  name="venue"
                  required
                  value={formData.venue}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                  placeholder="E.g., Main Auditorium, GATE Campus"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 mb-1">Description *</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <FileText className="h-5 w-5 text-secondary-400" />
                </div>
                <textarea
                  name="description"
                  required
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  className="input-field pl-10 py-3 mb-0 resize-none"
                  placeholder="Provide details about the event, rules, schedule, etc."
                ></textarea>
              </div>
            </div>
            
            {/* Image Upload */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 mb-2">Event Poster</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-secondary-300 border-dashed rounded-lg hover:bg-secondary-50 transition-colors">
                <div className="space-y-1 text-center">
                  {posterPreview ? (
                    <div className="relative inline-block">
                      <img src={posterPreview} alt="Preview" className="max-h-48 rounded-md" />
                      <button 
                        type="button" 
                        onClick={() => { setPoster(null); setPosterPreview(null); }}
                        className="absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full p-1 border border-red-200"
                      >
                        <XCircle size={20} className="lucide lucide-x-circle" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <ImageIcon className="mx-auto h-12 w-12 text-secondary-400" />
                      <div className="flex text-sm text-secondary-600 justify-center">
                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none py-1 px-2">
                          <span>Upload a file</span>
                          <input type="file" className="sr-only" accept="image/*" onChange={handleImageChange} />
                        </label>
                        <p className="pl-1 py-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-secondary-500 mt-2">
                        PNG, JPG, GIF up to 5MB
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-secondary-200 mt-8 flex justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
            >
              {loading ? 'Publishing...' : 'Publish Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
