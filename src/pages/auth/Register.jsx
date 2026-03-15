import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, AlertCircle, Briefcase } from 'lucide-react';
import { registerUser } from '../../services/auth';
import { ROLES } from '../../utils/constants';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: ROLES.STUDENT,
    department: 'Computer Science'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await registerUser(formData.email, formData.password, formData.name, formData.role, formData.department);
      toast.success('Registration successful!');
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to register. Email might already be in use.');
      toast.error('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const departments = [
    'Computer Science', 'Information Technology', 'Electronics', 
    'Mechanical', 'Civil', 'Electrical', 'Management'
  ];

  return (
    <div className="min-h-screen bg-secondary-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="text-center block">
          <span className="text-3xl font-extrabold text-primary-600">GATE Portal</span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-secondary-900">
          Create a new account
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-premium sm:rounded-xl sm:px-10 border border-secondary-100">
          
          {error && (
            <div className="mb-4 bg-red-50 p-4 rounded-md flex items-start gap-3 border border-red-200">
              <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleRegister}>
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">I am registering as a:</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: ROLES.STUDENT})}
                  className={`py-2 px-4 border rounded-md text-sm font-medium transition-colors ${
                    formData.role === ROLES.STUDENT 
                    ? 'bg-primary-50 border-primary-500 text-primary-700' 
                    : 'bg-white border-secondary-300 text-secondary-700 hover:bg-secondary-50'
                  }`}
                >
                  Student Player
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: ROLES.ORGANIZER})}
                  className={`py-2 px-4 border rounded-md text-sm font-medium transition-colors ${
                    formData.role === ROLES.ORGANIZER 
                    ? 'bg-primary-50 border-primary-500 text-primary-700' 
                    : 'bg-white border-secondary-300 text-secondary-700 hover:bg-secondary-50'
                  }`}
                >
                  Event Organizer
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: ROLES.ADMIN})}
                  className={`py-2 px-4 border rounded-md text-sm font-medium transition-colors ${
                    formData.role === ROLES.ADMIN 
                    ? 'bg-primary-50 border-primary-500 text-primary-700' 
                    : 'bg-white border-secondary-300 text-secondary-700 hover:bg-secondary-50'
                  }`}
                >
                  Administrator
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700">Full Name</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700">Email address</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                  placeholder="you@gateway.edu"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700">Department</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Briefcase className="h-5 w-5 text-secondary-400" />
                </div>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700">Password</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700">Confirm Password</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-secondary-400" />
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="input-field pl-10 mb-0"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-secondary-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-secondary-500">
                  Already have an account?
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Link
                to="/login"
                className="w-full flex justify-center py-2.5 px-4 border border-secondary-300 rounded-lg shadow-sm text-sm font-medium text-secondary-700 bg-white hover:bg-secondary-50 transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
