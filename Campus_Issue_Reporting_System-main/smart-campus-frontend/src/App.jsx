import { useState, createContext, useContext, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CheckCircle, AlertTriangle, Users, Settings, LogOut,
  Plus, Trash2, Edit, MessageSquare, Send, Eye, Zap, TrendingUp,
  User, ArrowRight, Clock
} from 'lucide-react';
import * as api from './api';

// Auth Context
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  if (loading) {
    return <div className="container" style={{ paddingTop: '2rem', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

// Navbar Component
const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar container">
      <div className="navbar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <LayoutDashboard className="w-8 h-8 text-primary" style={{ color: '#3B82F6' }} />
        <div>
          <span className="college-name">Kongu Engineering College</span>
          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>
            Smart Campus Portal
          </div>
        </div>
        <span className="kec-tag">KEC</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {user ? (
          <>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Welcome, <strong style={{ color: 'white' }}>{user.name}</strong> ({user.role})
            </span>
            <button
              className="btn btn-secondary"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              <LogOut size={18} /> Logout
            </button>
          </>
        ) : (
          <>
            <button className="btn btn-secondary" onClick={() => navigate('/')}>
              Home
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/login')}>
              Log In
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/register')}>
              Sign Up
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

// Landing Page Component
const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="badge badge-kec" style={{ marginBottom: '1rem' }}>
            🎓 Kongu Engineering College • Campus Facility Portal
          </div>
          <h1>
            Smart Campus <br />
            <span className="gradient-text">Issue Reporting System</span>
          </h1>
          <p className="hero-subtitle">
            A fast, seamless, and automated platform for students, faculty, and maintenance staff to report, track, and resolve campus infrastructure, electrical, plumbing, and IT issues in real-time.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              onClick={() => (user ? navigate('/') : navigate('/login'))}
              style={{ fontSize: '1.05rem', padding: '0.9rem 2rem' }}
            >
              <Zap size={20} /> {user ? 'Go to Complaint Dashboard' : 'Report an Issue Now'}
            </button>
            {!user && (
              <>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate('/register')}
                  style={{ fontSize: '1.05rem', padding: '0.9rem 1.8rem' }}
                >
                  <User size={20} /> Create Account
                </button>
                <button
                  className="btn btn-accent"
                  onClick={() => navigate('/login')}
                  style={{ fontSize: '1.05rem', padding: '0.9rem 1.8rem' }}
                >
                  <ArrowRight size={20} /> Login & File
                </button>
              </>
            )}
          </div>
        </div>

        <div className="hero-image-card">
          <img src="/kec_hero.png" alt="Kongu Engineering College Campus" />
          <div className="hero-image-overlay">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ color: 'white', fontWeight: '800' }}>Kongu Engineering College</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Perundurai, Erode • Autonomous Institution</p>
              </div>
              <span className="badge badge-resolved">24/7 Smart Campus Active</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Ribbon */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">1,250+</div>
          <div className="stat-label">Issues Successfully Resolved</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">&lt; 4 Hours</div>
          <div className="stat-label">Average Resolution Time</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">100%</div>
          <div className="stat-label">Campus Area Coverage</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">24 / 7</div>
          <div className="stat-label">Automated Dispatch System</div>
        </div>
      </section>

      {/* Categories Grid */}
      <div style={{ marginTop: '3rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Campus Support Categories</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
          Select a category to report maintenance or technical issues directly to staff
        </p>

        <div className="category-grid">
          <div className="category-card" onClick={() => (user ? navigate('/') : navigate('/login'))} style={{ cursor: 'pointer' }}>
            <div className="category-icon">⚡</div>
            <div>
              <h4>Electrical & Lighting</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Classroom lights, fan repairs, power sockets, DB board trips, and street lights.
              </p>
            </div>
          </div>

          <div className="category-card" onClick={() => (user ? navigate('/') : navigate('/login'))} style={{ cursor: 'pointer' }}>
            <div className="category-icon">💧</div>
            <div>
              <h4>Plumbing & Restrooms</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Water taps, washroom repairs, pipeline leakages, and RO water cooler maintenance.
              </p>
            </div>
          </div>

          <div className="category-card" onClick={() => (user ? navigate('/') : navigate('/login'))} style={{ cursor: 'pointer' }}>
            <div className="category-icon">💻</div>
            <div>
              <h4>IT & Wi-Fi Network</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Campus Wi-Fi connectivity, lab PC issues, Smart Class projectors, and LAN points.
              </p>
            </div>
          </div>

          <div className="category-card" onClick={() => (user ? navigate('/') : navigate('/login'))} style={{ cursor: 'pointer' }}>
            <div className="category-icon">🏛️</div>
            <div>
              <h4>General & Infrastructure</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Desk & chair repairs, door locks, window glass, AC units, and hostel amenities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Login Page
const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.loginUser(formData.email, formData.password);
      login(response.data, response.data.token);
      navigate('/');
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (!err.response) {
        setError('Server is connecting or waking up from Render free-tier sleep (takes ~30s). Please wait a moment and click Sign In again!');
      } else {
        setError('Login failed. Please check your email and password.');
      }
    } finally {
      setLoading(false);
    }
  };

  const autofillDemo = (email, password, role) => {
    setFormData({ email, password, role });
  };

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '440px', marginTop: '5vh', paddingBottom: '4rem' }}>
      <div className="glass-card">
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span className="badge badge-kec mb-2">Kongu Engineering College</span>
          <h2 style={{ marginTop: '0.5rem' }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Sign in to access your Issue Reporting Dashboard
          </p>
        </div>

        {error && (
          <div style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.75rem', borderRadius: '10px', marginBottom: '1.25rem', textAlign: 'center', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Login As</label>
            <select
              className="input-control"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="student">Student</option>
              <option value="staff">Maintenance Staff</option>
              <option value="admin">College Administrator</option>
            </select>
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              required
              className="input-control"
              placeholder="e.g. raj@college.edu or admin@college.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              required
              className="input-control"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem', padding: '0.85rem' }}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div style={{ marginTop: '1.75rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.25rem' }}>
          <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            Quick Demo Autofill:
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.75rem' }}
              onClick={() => autofillDemo('admin@college.edu', 'password123', 'admin')}
            >
              Admin Demo
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.75rem' }}
              onClick={() => autofillDemo('john@college.edu', 'password123', 'staff')}
            >
              Staff Demo
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.75rem' }}
              onClick={() => autofillDemo('raj@college.edu', 'password123', 'student')}
            >
              Student Demo
            </button>
          </div>
        </div>

        <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Don't have an account yet?{' '}
          <span
            onClick={() => navigate('/register')}
            style={{ color: '#60A5FA', cursor: 'pointer', fontWeight: '600', textDecoration: 'underline' }}
          >
            Create KEC Account
          </span>
        </p>
      </div>
    </div>
  );
};

// Register Page
const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.registerUser(formData.name, formData.email, formData.password, formData.role);
      login(response.data, response.data.token);
      navigate('/');
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (!err.response) {
        setError('Server is connecting or waking up from Render free-tier sleep (takes ~30s). Please wait a moment and click Sign Up again!');
      } else {
        setError('Registration failed. Please check details and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '460px', marginTop: '4vh', paddingBottom: '4rem' }}>
      <div className="glass-card">
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span className="badge badge-kec mb-2">Kongu Engineering College</span>
          <h2 style={{ marginTop: '0.5rem' }}>Create New Account</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Register as a Student, Staff, or Admin for Complaint Management
          </p>
        </div>

        {error && (
          <div style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.75rem', borderRadius: '10px', marginBottom: '1.25rem', textAlign: 'center', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              required
              className="input-control"
              placeholder="e.g. Ramesh Kumar"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Account Role</label>
            <select
              className="input-control"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="student">Student</option>
              <option value="staff">Maintenance Staff</option>
              <option value="admin">College Administrator</option>
            </select>
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              required
              className="input-control"
              placeholder="e.g. ramesh@college.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              required
              className="input-control"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.5rem', padding: '0.85rem' }}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Sign Up & Continue'}
          </button>
        </form>

        <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            style={{ color: '#60A5FA', cursor: 'pointer', fontWeight: '600', textDecoration: 'underline' }}
          >
            Log In Here
          </span>
        </p>
      </div>
    </div>
  );
};

// Issue Card Component
const IssueCard = ({ issue, onUpdate, onDelete, onComment, currentUser }) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      setIsUpdating(true);
      await api.addComment(issue._id, newComment);
      setNewComment('');
      onComment();
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusColor = (status) => {
    if (status === 'Resolved') return 'var(--success)';
    if (status === 'In Progress') return 'var(--warning)';
    return 'var(--danger)';
  };

  const getPriorityIcon = (priority) => {
    if (priority === 'High') return <Zap size={16} />;
    if (priority === 'Medium') return <AlertTriangle size={16} />;
    return <Clock size={16} />;
  };

  return (
    <div className="glass-card" style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ marginBottom: '0.5rem' }}>{issue.title}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            {issue.category} • {issue._id.substring(0, 8)}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span
            style={{
              padding: '0.4rem 0.8rem',
              borderRadius: '4px',
              backgroundColor: getStatusColor(issue.status),
              fontSize: '0.85rem',
              fontWeight: '500'
            }}
          >
            {issue.status}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
            {getPriorityIcon(issue.priority)}
            {issue.priority}
          </span>
        </div>
      </div>

      <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>{issue.description}</p>

      {issue.imageUrl && (
        <img
          src={`http://localhost:5000${issue.imageUrl}`}
          alt="Issue"
          style={{ maxHeight: '200px', marginBottom: '1rem', borderRadius: '4px', maxWidth: '100%' }}
        />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <span>Reported by: {issue.reportedBy?.name || 'Unknown'}</span>
        {issue.assignedTo && <span>Assigned to: {issue.assignedTo.name}</span>}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <button
          className="btn btn-secondary"
          onClick={() => setShowComments(!showComments)}
          style={{ flex: 1 }}
        >
          <MessageSquare size={16} /> Comments ({issue.comments?.length || 0})
        </button>
        {currentUser?.role === 'student' && currentUser?._id === issue.reportedBy?._id && (
          <button className="btn btn-secondary" onClick={() => onDelete(issue._id)}>
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {showComments && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
          <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1rem' }}>
            {issue.comments?.map((comment, idx) => (
              <div key={idx} style={{ marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                <strong style={{ color: 'var(--primary)' }}>{comment.postedBy?.name}</strong>
                <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)' }}>{comment.text}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="input-control"
              style={{ flex: 1 }}
            />
            <button
              className="btn btn-primary"
              onClick={handleAddComment}
              disabled={isUpdating}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Student Dashboard
const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [issues, setIssues] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', category: 'Electrical', image: null });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      setLoading(true);
      const response = await api.getIssues();
      setIssues(response.data);
    } catch (err) {
      console.error('Error fetching issues:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;

    try {
      setSubmitting(true);
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('category', formData.category);
      if (formData.image) {
        data.append('image', formData.image);
      }

      await api.createIssue(data);
      setFormData({ title: '', description: '', category: 'Electrical', image: null });
      setShowForm(false);
      fetchIssues();
    } catch (err) {
      console.error('Error creating issue:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this issue?')) {
      try {
        await api.deleteIssue(id);
        fetchIssues();
      } catch (err) {
        console.error('Error deleting issue:', err);
      }
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
        <h2>My Reported Issues</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} /> Report New Issue
        </button>
      </div>

      {showForm && (
        <div className="glass-card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Report New Issue</h3>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Title</label>
              <input
                type="text"
                required
                className="input-control"
                placeholder="e.g., Broken light in Library"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>Description</label>
              <textarea
                required
                className="input-control"
                placeholder="Describe the issue in detail..."
                rows="4"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>Category</label>
              <select
                className="input-control"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option>Electrical</option>
                <option>Plumbing</option>
                <option>IT</option>
                <option>Cleaning</option>
                <option>Lab Equipment</option>
                <option>Other</option>
              </select>
            </div>
            <div className="input-group">
              <label>Upload Image (Optional)</label>
              <input
                type="file"
                accept="image/*"
                className="input-control"
                onChange={(e) => setFormData({ ...formData, image: e.target.files?.[0] })}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
                style={{ flex: 1 }}
              >
                {submitting ? 'Submitting...' : 'Submit Issue'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div>
        {loading ? (
          <p>Loading issues...</p>
        ) : issues.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No issues reported yet</p>
        ) : (
          issues.map((issue) => (
            <IssueCard
              key={issue._id}
              issue={issue}
              onUpdate={fetchIssues}
              onDelete={handleDelete}
              onComment={fetchIssues}
              currentUser={user}
            />
          ))
        )}
      </div>
    </div>
  );
};

// Staff Dashboard
const StaffDashboard = () => {
  const { user } = useAuth();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      setLoading(true);
      const response = await api.getIssues();
      setIssues(response.data);
    } catch (err) {
      console.error('Error fetching issues:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (issueId, newStatus) => {
    try {
      await api.updateIssue(issueId, { status: newStatus });
      fetchIssues();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>My Assigned Work</h2>

      {loading ? (
        <p>Loading issues...</p>
      ) : issues.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <CheckCircle size={48} style={{ color: 'var(--success)', margin: '0 auto 1rem' }} />
          <p>No issues assigned to you yet</p>
        </div>
      ) : (
        <div>
          {issues.map((issue) => (
            <div key={issue._id} className="glass-card" style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <div>
                  <h3>{issue.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {issue.category} • Priority: {issue.priority}
                  </p>
                </div>
                <select
                  value={issue.status}
                  onChange={(e) => handleStatusUpdate(issue._id, e.target.value)}
                  className="input-control"
                  style={{ width: '150px' }}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </div>

              <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>{issue.description}</p>

              {issue.imageUrl && (
                <img
                  src={`http://localhost:5000${issue.imageUrl}`}
                  alt="Issue"
                  style={{ maxHeight: '150px', marginBottom: '1rem', borderRadius: '4px' }}
                />
              )}

              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Reported by: {issue.reportedBy?.name || 'Unknown'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Admin Dashboard
const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [staff, setStaff] = useState([]);
  const [workload, setWorkload] = useState([]);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newStaffForm, setNewStaffForm] = useState(false);
  const [staffFormData, setStaffFormData] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [analyticsRes, staffRes, workloadRes, issuesRes] = await Promise.all([
        api.getAnalytics(),
        api.getStaff(),
        api.getStaffWorkload(),
        api.getIssues()
      ]);

      setAnalytics(analyticsRes.data);
      setStaff(staffRes.data);
      setWorkload(workloadRes.data);
      setIssues(issuesRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    try {
      await api.createStaff(staffFormData.name, staffFormData.email, staffFormData.password);
      setStaffFormData({ name: '', email: '', password: '' });
      setNewStaffForm(false);
      fetchData();
    } catch (err) {
      console.error('Error creating staff:', err);
    }
  };

  const handleDeleteStaff = async (id) => {
    if (confirm('Are you sure you want to delete this staff member?')) {
      try {
        await api.deleteStaff(id);
        fetchData();
      } catch (err) {
        console.error('Error deleting staff:', err);
      }
    }
  };

  const handleAssignIssue = async (issueId, staffId, priority) => {
    try {
      await api.assignIssue(issueId, staffId, priority);
      fetchData();
    } catch (err) {
      console.error('Error assigning issue:', err);
    }
  };

  return (
    <div className="animate-fade-in">
      {loading && <p>Loading data...</p>}

      {analytics && (
        <>
          <h2 style={{ marginBottom: '1.5rem' }}>Dashboard Analytics</h2>

          <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
            <div className="glass-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Issues</p>
                  <h3>{analytics.summary.total}</h3>
                </div>
                <LayoutDashboard size={32} style={{ color: 'var(--primary)' }} />
              </div>
            </div>
            <div className="glass-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Pending</p>
                  <h3 style={{ color: 'var(--danger)' }}>{analytics.summary.pending}</h3>
                </div>
                <AlertTriangle size={32} style={{ color: 'var(--danger)' }} />
              </div>
            </div>
            <div className="glass-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>In Progress</p>
                  <h3 style={{ color: 'var(--warning)' }}>{analytics.summary.inProgress}</h3>
                </div>
                <Zap size={32} style={{ color: 'var(--warning)' }} />
              </div>
            </div>
            <div className="glass-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Resolved</p>
                  <h3 style={{ color: 'var(--success)' }}>{analytics.summary.resolved}</h3>
                </div>
                <CheckCircle size={32} style={{ color: 'var(--success)' }} />
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Category Breakdown</h3>
            <div className="glass-card">
              {analytics.categoryStats.map((stat) => (
                <div key={stat._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0' }}>
                  <span>{stat._id}</span>
                  <strong>{stat.count}</strong>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <h2 style={{ marginBottom: '1.5rem' }}>Staff Management</h2>

      <div style={{ marginBottom: '2rem' }}>
        <button
          className="btn btn-primary"
          onClick={() => setNewStaffForm(!newStaffForm)}
          style={{ marginBottom: '1rem' }}
        >
          <Plus size={18} /> Add Staff Member
        </button>

        {newStaffForm && (
          <div className="glass-card" style={{ marginBottom: '1rem' }}>
            <form onSubmit={handleAddStaff}>
              <div className="input-group">
                <label>Name</label>
                <input
                  type="text"
                  required
                  className="input-control"
                  value={staffFormData.name}
                  onChange={(e) => setStaffFormData({ ...staffFormData, name: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  required
                  className="input-control"
                  value={staffFormData.email}
                  onChange={(e) => setStaffFormData({ ...staffFormData, email: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  required
                  className="input-control"
                  value={staffFormData.password}
                  onChange={(e) => setStaffFormData({ ...staffFormData, password: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary">
                  Add Staff
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setNewStaffForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {workload.map((member) => (
          <div key={member._id} className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
              <div>
                <h4>{member.name}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{member.email}</p>
              </div>
              <button
                className="btn btn-secondary"
                onClick={() => handleDeleteStaff(member._id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
              <div>
                <p style={{ color: 'var(--text-muted)' }}>Total</p>
                <strong>{member.totalIssues}</strong>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }}>Completed</p>
                <strong style={{ color: 'var(--success)' }}>{member.completedIssues}</strong>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }}>In Progress</p>
                <strong style={{ color: 'var(--warning)' }}>{member.inProgressIssues}</strong>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)' }}>Pending</p>
                <strong style={{ color: 'var(--danger)' }}>{member.pendingIssues}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ marginBottom: '1.5rem' }}>Issue Management</h2>
      <div>
        {issues.map((issue) => (
          <div key={issue._id} className="glass-card" style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
              <div>
                <h4>{issue.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {issue.category} • {issue.status}
                </p>
              </div>
              <select
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    handleAssignIssue(issue._id, e.target.value, issue.priority);
                    e.target.value = '';
                  }
                }}
                className="input-control"
                style={{ width: '150px' }}
              >
                <option value="">Assign to...</option>
                {staff.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Reported by: {issue.reportedBy?.name} • Assigned to: {issue.assignedTo?.name || 'Unassigned'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Protected Route
const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" />;
  }

  return children;
};

// Home Page Router
const HomePage = () => {
  const { user } = useAuth();

  if (!user) {
    return <LandingPage />;
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      {user.role === 'student' && <StudentDashboard />}
      {user.role === 'staff' && <StaffDashboard />}
      {user.role === 'admin' && <AdminDashboard />}
    </div>
  );
};

// Main App Component
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={<HomePage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
