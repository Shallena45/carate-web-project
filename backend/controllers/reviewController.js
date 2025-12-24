import Review from '../models/Review.js';
import Product from '../models/Product.js';

// @desc    Get all reviews for a product
// @route   GET /api/reviews/product/:productId
// @access  Public
export const getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    // Calculate average rating
    const avgRating = reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

    res.status(200).json({
      success: true,
      count: reviews.length,
      averageRating: avgRating.toFixed(1),
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private (Authenticated users only)
export const createReview = async (req, res, next) => {
  try {
    const { productId, rating, comment, orderId, userName } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Product not found',
          code: 'PRODUCT_NOT_FOUND',
        },
      });
    }

    // Check if user already reviewed this product
    const existingReview = await Review.findOne({
      product: productId,
      user: req.user?._id || req.body.userId,
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'You have already reviewed this product',
          code: 'DUPLICATE_REVIEW',
        },
      });
    }

    // Create review
    const review = await Review.create({
      product: productId,
      user: req.user?._id || req.body.userId,
      order: orderId,
      rating,
      comment,
      userName: userName || req.user?.name || 'Anonymous',
      verified: !!orderId, // Mark as verified if from an order
    });

    // Update product rating
    await updateProductRating(productId);

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review,
    });
  } catch (error) {
    // Handle duplicate review error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'You have already reviewed this product',
          code: 'DUPLICATE_REVIEW',
        },
      });
    }
    next(error);
  }
};

// @desc    Update product average rating
// @access  Private helper function
const updateProductRating = async (productId) => {
  try {
    const reviews = await Review.find({ product: productId });
    
    if (reviews.length > 0) {
      const avgRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
      await Product.findByIdAndUpdate(productId, {
        rating: avgRating,
        reviewCount: reviews.length,
      });
    }
  } catch (error) {
    console.error('Error updating product rating:', error);
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (User who created it or Admin)
export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Review not found',
          code: 'REVIEW_NOT_FOUND',
        },
      });
    }

    // Check if user owns the review or is admin
    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: {
          message: 'Not authorized to delete this review',
          code: 'UNAUTHORIZED',
        },
      });
    }

    const productId = review.product;
    await review.deleteOne();

    // Update product rating
    await updateProductRating(productId);

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
