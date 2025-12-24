import { useState, useEffect } from 'react';
import { customRequestsAPI } from '../../services/api';
import './AdminCustomRequests.css';

const AdminCustomRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedRequest, setExpandedRequest] = useState(null);
  const [editingRequest, setEditingRequest] = useState(null);
  const [updateData, setUpdateData] = useState({
    status: '',
    adminNotes: '',
    quotedPrice: '',
    estimatedDays: '',
  });

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await customRequestsAPI.getAll();
      setRequests(data.requests);
    } catch (err) {
      console.error('Error fetching custom requests:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExpand = (requestId) => {
    setExpandedRequest(expandedRequest === requestId ? null : requestId);
  };

  const handleEdit = (request) => {
    setEditingRequest(request._id);
    setUpdateData({
      status: request.status,
      adminNotes: request.adminNotes || '',
      quotedPrice: request.quotedPrice || '',
      estimatedDays: request.estimatedDays || '',
    });
  };

  const handleUpdate = async (requestId) => {
    try {
      const dataToSend = {
        status: updateData.status,
        adminNotes: updateData.adminNotes,
      };
      
      if (updateData.quotedPrice) {
        dataToSend.quotedPrice = parseFloat(updateData.quotedPrice);
      }
      if (updateData.estimatedDays) {
        dataToSend.estimatedDays = parseInt(updateData.estimatedDays);
      }

      await customRequestsAPI.update(requestId, dataToSend);
      setEditingRequest(null);
      alert('Request updated successfully!');
      await fetchRequests();
    } catch (err) {
      console.error('Error updating request:', err);
      alert('Error updating request: ' + err.message);
    }
  };

  const handleDelete = async (requestId) => {
    if (window.confirm('Are you sure you want to delete this custom request?')) {
      try {
        await customRequestsAPI.delete(requestId);
        setRequests(prev => prev.filter(r => r._id !== requestId));
        alert('Request deleted successfully!');
      } catch (err) {
        console.error('Error deleting request:', err);
        alert('Error deleting request: ' + err.message);
      }
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#FFC107',
      reviewing: '#2196F3',
      quoted: '#9C27B0',
      approved: '#4CAF50',
      'in-progress': '#FF9800',
      completed: '#4CAF50',
      cancelled: '#F44336',
    };
    return colors[status] || '#757575';
  };

  return (
    <div className="admin-custom-requests">
      <div className="admin-header">
        <div>
          <h1>Custom Design Requests</h1>
          <p>Manage customer custom jewelry requests</p>
        </div>
        <div className="request-stats">
          <span className="stat-badge">
            Total: {requests.length}
          </span>
          <span className="stat-badge pending">
            Pending: {requests.filter(r => r.status === 'pending').length}
          </span>
        </div>
      </div>

      {error && (
        <div className="error-message">
          Error: {error}
        </div>
      )}

      {loading ? (
        <div className="loading-message">
          <p>Loading custom requests...</p>
        </div>
      ) : requests.length === 0 ? (
        <div className="empty-state-card">
          <span className="empty-icon">✨</span>
          <h3>No custom requests yet</h3>
          <p>Customer design requests will appear here</p>
        </div>
      ) : (
        <div className="requests-list">
          {requests.map(request => (
            <div
              key={request._id}
              className="request-card"
              data-status={request.status}
            >
              <div className="request-header" onClick={() => handleExpand(request._id)}>
                <div className="request-info">
                  <h3>{request.customerInfo.name}</h3>
                  <p className="request-type">{request.designDetails.type} - {request.designDetails.material}</p>
                </div>
                <div className="request-meta">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(request.status) }}
                  >
                    {request.status.toUpperCase()}
                  </span>
                  <span className="request-date">
                    {new Date(request.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <button className="expand-btn">
                    {expandedRequest === request._id ? '▲' : '▼'}
                  </button>
                </div>
              </div>

              {expandedRequest === request._id && (
                <div className="request-details">
                  <div className="details-grid">
                    <div className="detail-section">
                      <h4>Contact Information</h4>
                      <p><strong>Email:</strong> {request.customerInfo.email}</p>
                      <p><strong>Phone:</strong> {request.customerInfo.phone}</p>
                    </div>

                    <div className="detail-section">
                      <h4>Design Specifications</h4>
                      <p><strong>Type:</strong> {request.designDetails.type}</p>
                      <p><strong>Material:</strong> {request.designDetails.material}</p>
                      <p><strong>Gemstone:</strong> {request.designDetails.gemstone}</p>
                      <p><strong>Size:</strong> {request.designDetails.size}</p>
                      <p><strong>Occasion:</strong> {request.designDetails.occasion}</p>
                    </div>

                    <div className="detail-section">
                      <h4>Budget Range</h4>
                      <p className="budget-range">
                        Rs. {request.designDetails.budget.min.toLocaleString()} - Rs. {request.designDetails.budget.max.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="detail-section full-width">
                    <h4>Design Description</h4>
                    <p className="description-text">{request.designDetails.description}</p>
                  </div>

                  {request.designDetails.inspiration && (
                    <div className="detail-section full-width">
                      <h4>Inspiration & References</h4>
                      <p className="description-text">{request.designDetails.inspiration}</p>
                    </div>
                  )}

                  {editingRequest === request._id ? (
                    <div className="edit-form">
                      <h4>Update Request</h4>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Status</label>
                          <select
                            value={updateData.status}
                            onChange={(e) => setUpdateData({ ...updateData, status: e.target.value })}
                          >
                            <option value="pending">Pending</option>
                            <option value="reviewing">Reviewing</option>
                            <option value="quoted">Quoted</option>
                            <option value="approved">Approved</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label>Quoted Price (PKR)</label>
                          <input
                            type="number"
                            value={updateData.quotedPrice}
                            onChange={(e) => setUpdateData({ ...updateData, quotedPrice: e.target.value })}
                            placeholder="Enter quoted price"
                          />
                        </div>
                        <div className="form-group">
                          <label>Estimated Days</label>
                          <input
                            type="number"
                            value={updateData.estimatedDays}
                            onChange={(e) => setUpdateData({ ...updateData, estimatedDays: e.target.value })}
                            placeholder="Days to complete"
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Admin Notes</label>
                        <textarea
                          value={updateData.adminNotes}
                          onChange={(e) => setUpdateData({ ...updateData, adminNotes: e.target.value })}
                          rows="3"
                          placeholder="Add notes about this request..."
                        />
                      </div>
                      <div className="edit-actions">
                        <button onClick={() => handleUpdate(request._id)} className="save-btn">
                          Save Changes
                        </button>
                        <button onClick={() => setEditingRequest(null)} className="cancel-btn">
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {(request.quotedPrice || request.estimatedDays || request.adminNotes) && (
                        <div className="admin-info">
                          <h4>Admin Information</h4>
                          {request.quotedPrice && (
                            <p><strong>Quoted Price:</strong> Rs. {request.quotedPrice.toLocaleString()}</p>
                          )}
                          {request.estimatedDays && (
                            <p><strong>Estimated Days:</strong> {request.estimatedDays} days</p>
                          )}
                          {request.adminNotes && (
                            <p><strong>Notes:</strong> {request.adminNotes}</p>
                          )}
                        </div>
                      )}

                      <div className="request-actions">
                        <a href={`mailto:${request.customerInfo.email}?subject=Custom Design Request - ${request.designDetails.type}`} className="reply-btn">
                          ↩️ Reply via Email
                        </a>
                        <button onClick={() => handleEdit(request)} className="edit-btn">
                          ✏️ Edit Request
                        </button>
                        <button onClick={() => handleDelete(request._id)} className="delete-btn">
                          🗑️ Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCustomRequests;
