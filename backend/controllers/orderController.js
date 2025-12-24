import Order from '../models/Order.js';

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private (Admin only)
export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).populate('items.product').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Public (customer can view their order)
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');

    if (!order) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Order not found',
          code: 'ORDER_NOT_FOUND',
        },
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new order
// @route   POST /api/orders
// @access  Public
export const createOrder = async (req, res, next) => {
  try {
    const { customerInfo, items, subtotal, shipping, tax, total } = req.body;

    // Validate items array
    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Order must contain at least one item',
          code: 'EMPTY_ORDER',
        },
      });
    }

    // Verify total calculation (including tax)
    const calculatedTotal = subtotal + shipping + (tax || 0);
    if (Math.abs(calculatedTotal - total) > 1) { // Allow 1 rupee difference for rounding
      return res.status(400).json({
        success: false,
        error: {
          message: `Order total calculation mismatch. Expected: ${calculatedTotal}, Received: ${total}`,
          code: 'INVALID_TOTAL',
        },
      });
    }

    const order = await Order.create({
      customerInfo,
      items,
      subtotal,
      shipping,
      tax: tax || 0,
      total,
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private (Admin only)
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, trackingNumber, carrier, estimatedDelivery, trackingUrl, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Order not found',
          code: 'ORDER_NOT_FOUND',
        },
      });
    }

    // Validate status
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid order status',
          code: 'INVALID_STATUS',
        },
      });
    }

    // Update status if provided
    if (status) {
      order.status = status;
      
      // Add to status history
      order.tracking.statusHistory.push({
        status,
        date: new Date(),
        note: note || `Order status updated to ${status}`,
      });
    }

    // Update tracking information if provided
    if (trackingNumber) order.tracking.trackingNumber = trackingNumber;
    if (carrier) order.tracking.carrier = carrier;
    if (estimatedDelivery) order.tracking.estimatedDelivery = estimatedDelivery;
    if (trackingUrl) order.tracking.trackingUrl = trackingUrl;

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order updated successfully',
      order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by tracking number
// @route   GET /api/orders/track/:trackingNumber
// @access  Public
export const trackOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ 
      'tracking.trackingNumber': req.params.trackingNumber 
    }).populate('items.product');

    if (!order) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Order not found with this tracking number',
          code: 'ORDER_NOT_FOUND',
        },
      });
    }

    res.status(200).json({
      success: true,
      order: {
        orderNumber: order.orderNumber,
        status: order.status,
        tracking: order.tracking,
        items: order.items,
        total: order.total,
        createdAt: order.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};
