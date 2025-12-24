import { useState, useEffect } from 'react';
import { inquiriesAPI } from '../../services/api';
import './AdminInquiries.css';

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const data = await inquiriesAPI.getAll();
      setInquiries(data.inquiries);
    } catch (err) {
      console.error('Error fetching inquiries:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (inquiryId) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      try {
        await inquiriesAPI.delete(inquiryId);
        setInquiries(prev => prev.filter(i => i._id !== inquiryId));
        alert('Inquiry deleted successfully!');
      } catch (err) {
        console.error('Error deleting inquiry:', err);
        alert('Error deleting inquiry: ' + err.message);
      }
    }
  };

  const handleMarkAsRead = async (inquiryId) => {
    try {
      await inquiriesAPI.updateStatus(inquiryId, { status: 'read' });
      setInquiries(prev =>
        prev.map(i => (i._id === inquiryId ? { ...i, status: 'read' } : i))
      );
    } catch (err) {
      console.error('Error updating inquiry:', err);
      alert('Error updating inquiry: ' + err.message);
    }
  };

  const handleMarkAsResponded = async (inquiryId) => {
    try {
      await inquiriesAPI.updateStatus(inquiryId, { status: 'responded' });
      setInquiries(prev =>
        prev.map(i => (i._id === inquiryId ? { ...i, status: 'responded' } : i))
      );
      alert('Inquiry marked as responded!');
    } catch (err) {
      console.error('Error updating inquiry:', err);
      alert('Error updating inquiry: ' + err.message);
    }
  };

  return (
    <div className="admin-inquiries">
      <div className="admin-header">
        <div>
          <h1>Customer Inquiries</h1>
          <p>Manage customer messages and feedback</p>
        </div>
        <div className="inquiry-stats">
          <span className="stat-badge">
            Total: {inquiries.length}
          </span>
          <span className="stat-badge unread">
            New: {inquiries.filter(i => i.status === 'new').length}
          </span>
        </div>
      </div>

      {error && (
        <div className="error-message" style={{ 
          background: '#ffe5e5', 
          color: '#d32f2f', 
          padding: '15px', 
          borderRadius: '15px', 
          marginBottom: '20px' 
        }}>
          Error: {error}
        </div>
      )}

      {loading ? (
        <div className="loading-message" style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading inquiries...</p>
        </div>
      ) : inquiries.length === 0 ? (
        <div className="empty-state-card">
          <span className="empty-icon">💬</span>
          <h3>No inquiries yet</h3>
          <p>Customer messages will appear here</p>
        </div>
      ) : (
        <div className="inquiries-list">
          {inquiries.map(inquiry => (
            <div
              key={inquiry._id}
              className={`inquiry-card ${inquiry.status === 'new' ? 'unread' : ''}`}
              data-status={inquiry.status}
            >
              <div className="inquiry-header">
                <div className="inquiry-info">
                  <h3>{inquiry.name}</h3>
                  <p className="inquiry-email">{inquiry.email}</p>
                </div>
                <div className="inquiry-meta">
                  <span className="inquiry-date">
                    {new Date(inquiry.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {inquiry.status === 'new' && (
                    <span className="unread-badge">New</span>
                  )}
                  {inquiry.status === 'read' && (
                    <span className="unread-badge" style={{ background: '#2196F3' }}>Read</span>
                  )}
                  {inquiry.status === 'responded' && (
                    <span className="unread-badge" style={{ background: '#4CAF50' }}>Responded</span>
                  )}
                </div>
              </div>

              <div className="inquiry-body">
                <h4 className="inquiry-subject">{inquiry.subject}</h4>
                <p className="inquiry-message">{inquiry.message}</p>
              </div>

              <div className="inquiry-actions">
                <a href={`mailto:${inquiry.email}?subject=Re: ${inquiry.subject}`} className="reply-btn">
                  ↩️ Reply via Email
                </a>
                {inquiry.status === 'new' && (
                  <button
                    onClick={() => handleMarkAsRead(inquiry._id)}
                    className="mark-read-btn"
                  >
                    ✓ Mark as Read
                  </button>
                )}
                {inquiry.status === 'read' && (
                  <button
                    onClick={() => handleMarkAsResponded(inquiry._id)}
                    className="mark-responded-btn"
                  >
                    ✉️ Mark as Responded
                  </button>
                )}
                <button
                  onClick={() => handleDelete(inquiry._id)}
                  className="delete-btn"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminInquiries;
