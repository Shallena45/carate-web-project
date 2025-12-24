import { useState } from 'react';
import { reviewsAPI } from '../services/api';
import './ReviewModal.css';

const ReviewModal = ({ isOpen, onClose, orderItems, orderId }) => {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [ratings, setRatings] = useState({});
  const [comments, setComments] = useState({});
  const [hoveredRating, setHoveredRating] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen || !orderItems || orderItems.length === 0) return null;

  const currentItem = orderItems[currentItemIndex];
  const currentRating = ratings[currentItem.product] || 0;
  const currentComment = comments[currentItem.product] || '';

  const handleRatingClick = (rating) => {
    setRatings({
      ...ratings,
      [currentItem.product]: rating,
    });
  };

  const handleCommentChange = (e) => {
    setComments({
      ...comments,
      [currentItem.product]: e.target.value,
    });
  };

  const handleNext = () => {
    if (currentItemIndex < orderItems.length - 1) {
      setCurrentItemIndex(currentItemIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentItemIndex > 0) {
      setCurrentItemIndex(currentItemIndex - 1);
    }
  };

  const handleSkip = () => {
    if (currentItemIndex < orderItems.length - 1) {
      handleNext();
    } else {
      onClose();
    }
  };

  const handleSubmitReview = async () => {
    if (!currentRating || !currentComment.trim()) {
      alert('Please provide both rating and comment');
      return;
    }

    setSubmitting(true);
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      await reviewsAPI.create({
        productId: currentItem.product,
        rating: currentRating,
        comment: currentComment.trim(),
        orderId: orderId,
        userId: user._id,
        userName: user.name || 'Anonymous',
      });

      alert('Thank you for your review!');

      // Move to next item or close
      if (currentItemIndex < orderItems.length - 1) {
        handleNext();
      } else {
        onClose();
      }
    } catch (error) {
      console.error('Error submitting review:', error);
      alert(error.message || 'Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitAll = async () => {
    const reviewsToSubmit = orderItems.filter(
      item => ratings[item.product] && comments[item.product]?.trim()
    );

    if (reviewsToSubmit.length === 0) {
      alert('Please rate and review at least one product');
      return;
    }

    setSubmitting(true);
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      for (const item of reviewsToSubmit) {
        await reviewsAPI.create({
          productId: item.product,
          rating: ratings[item.product],
          comment: comments[item.product].trim(),
          orderId: orderId,
          userId: user._id,
          userName: user.name || 'Anonymous',
        });
      }

      alert(`Thank you! ${reviewsToSubmit.length} review(s) submitted successfully!`);
      onClose();
    } catch (error) {
      console.error('Error submitting reviews:', error);
      alert(error.message || 'Failed to submit reviews. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="review-modal-overlay" onClick={onClose}>
      <div className="review-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>Rate Your Purchase</h2>
          <p>Help others by sharing your experience</p>
          <div className="progress-indicator">
            {orderItems.map((_, index) => (
              <span
                key={index}
                className={`progress-dot ${index === currentItemIndex ? 'active' : ''} ${
                  ratings[orderItems[index].product] ? 'completed' : ''
                }`}
              />
            ))}
          </div>
        </div>

        <div className="modal-body">
          <div className="product-info">
            <img src={currentItem.image} alt={currentItem.name} />
            <div>
              <h3>{currentItem.name}</h3>
              <p className="item-count">
                Item {currentItemIndex + 1} of {orderItems.length}
              </p>
            </div>
          </div>

          <div className="rating-section">
            <label>Your Rating *</label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star ${
                    star <= (hoveredRating[currentItem.product] || currentRating) ? 'filled' : ''
                  }`}
                  onClick={() => handleRatingClick(star)}
                  onMouseEnter={() =>
                    setHoveredRating({ ...hoveredRating, [currentItem.product]: star })
                  }
                  onMouseLeave={() =>
                    setHoveredRating({ ...hoveredRating, [currentItem.product]: 0 })
                  }
                >
                  ★
                </span>
              ))}
              <span className="rating-text">
                {currentRating > 0 && (
                  <>
                    {currentRating === 1 && 'Poor'}
                    {currentRating === 2 && 'Fair'}
                    {currentRating === 3 && 'Good'}
                    {currentRating === 4 && 'Very Good'}
                    {currentRating === 5 && 'Excellent'}
                  </>
                )}
              </span>
            </div>
          </div>

          <div className="comment-section">
            <label>Your Review *</label>
            <textarea
              value={currentComment}
              onChange={handleCommentChange}
              placeholder="Share your experience with this product..."
              rows="4"
              maxLength="1000"
            />
            <span className="char-count">{currentComment.length}/1000</span>
          </div>
        </div>

        <div className="modal-footer">
          <div className="footer-left">
            {currentItemIndex > 0 && (
              <button onClick={handlePrevious} className="btn-secondary">
                ← Previous
              </button>
            )}
          </div>
          <div className="footer-right">
            <button onClick={handleSkip} className="btn-skip">
              Skip
            </button>
            {currentItemIndex < orderItems.length - 1 ? (
              <button onClick={handleSubmitReview} className="btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit & Next →'}
              </button>
            ) : (
              <button onClick={handleSubmitReview} className="btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            )}
          </div>
        </div>

        <div className="submit-all-section">
          <button onClick={handleSubmitAll} className="btn-submit-all" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit All Reviews'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
