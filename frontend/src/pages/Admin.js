import { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/Admin.css';

function Admin() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('All');

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/applicants');
        setApplicants(response.data);
      } catch (err) {
        console.error('Error fetching applicants:', err);
        setError('Failed to load applicants. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, []);

  const filteredApplicants = applicants.filter(applicant => {
    const matchesSearch = 
      applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.phone.includes(searchTerm);
    
    const matchesRole = filterRole === 'All' || applicant.role === filterRole;
    
    return matchesSearch && matchesRole;
  });

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case 'Intern':
        return 'badge-intern';
      case 'Volunteer':
        return 'badge-volunteer';
      default:
        return 'badge-default';
    }
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading-spinner"></div>
        <p>Loading applicants...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-container">
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="retry-button"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Applicant Dashboard</h1>
        <p className="applicant-count">
          Showing {filteredApplicants.length} {filteredApplicants.length === 1 ? 'applicant' : 'applicants'}
        </p>
      </div>

      <div className="admin-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search applicants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="role-filter" className="filter-label">Filter by Role:</label>
          <select
            id="role-filter"
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="role-select"
          >
            <option value="All">All Roles</option>
            <option value="Intern">Intern</option>
            <option value="Volunteer">Volunteer</option>
          </select>
        </div>
      </div>

      {filteredApplicants.length === 0 ? (
        <div className="no-results">
          <p>No applicants found matching your criteria.</p>
        </div>
      ) : (
        <div className="applicants-grid">
          {filteredApplicants.map((applicant, index) => (
            <div key={applicant._id || index} className="applicant-card">
              <div className="applicant-header">
                <h3 className="applicant-name">{applicant.name}</h3>
                <span className={`role-badge ${getRoleBadgeClass(applicant.role)}`}>
                  {applicant.role}
                </span>
              </div>
              
              <div className="applicant-details">
                <div className="detail-item">
                  <span className="detail-label">Email:</span>
                  <a href={`mailto:${applicant.email}`} className="detail-value">
                    {applicant.email}
                  </a>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Phone:</span>
                  <a href={`tel:${applicant.phone}"`} className="detail-value">
                    {applicant.phone}
                  </a>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Registered:</span>
                  <span className="detail-value">
                    {new Date(applicant.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Admin;
