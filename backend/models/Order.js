import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
    },
    customerInfo: {
      name: {
        type: String,
        required: [true, 'Customer name is required'],
        trim: true,
      },
      email: {
        type: String,
        required: [true, 'Customer email is required'],
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
      },
      phone: {
        type: String,
        required: [true, 'Phone number is required'],
      },
      address: {
        type: String,
        required: [true, 'Address is required'],
      },
      city: {
        type: String,
        required: [true, 'City is required'],
      },
      state: {
        type: String,
        required: [true, 'State is required'],
      },
      postalCode: {
        type: String,
        required: [true, 'Postal code is required'],
      },
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
          min: 0,
        },
        quantity: {
          type: Number,
          required: true,
          min: [1, 'Quantity must be at least 1'],
        },
        image: String,
      },
    ],
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    shipping: {
      type: Number,
      required: true,
      min: 0,
    },
    tax: {
      type: Number,
      default: 0,
      min: 0,
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    paymentMethod: {
      type: String,
      default: 'Card',
    },
    tracking: {
      trackingNumber: {
        type: String,
        default: '',
      },
      carrier: {
        type: String,
        default: '',
      },
      estimatedDelivery: {
        type: Date,
      },
      trackingUrl: {
        type: String,
        default: '',
      },
      statusHistory: [{
        status: String,
        date: {
          type: Date,
          default: Date.now,
        },
        note: String,
      }],
    },
  },
  {
    timestamps: true,
  }
);

// Generate order number before saving
orderSchema.pre('save', function (next) {
  if (!this.orderNumber) {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    this.orderNumber = `ORD-${timestamp}-${random}`;
  }
  
  // Initialize tracking object if it doesn't exist
  if (this.isNew) {
    if (!this.tracking) {
      this.tracking = {};
    }
    if (!this.tracking.statusHistory) {
      this.tracking.statusHistory = [];
    }
    this.tracking.statusHistory.push({
      status: this.status,
      date: new Date(),
      note: 'Order placed successfully',
    });
  }
  
  next();
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
