import mongoose from 'mongoose';

const customRequestSchema = new mongoose.Schema(
  {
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
    },
    designDetails: {
      type: {
        type: String,
        required: [true, 'Jewelry type is required'],
        enum: ['Ring', 'Necklace', 'Earrings', 'Bracelet', 'Other'],
      },
      material: {
        type: String,
        required: [true, 'Material preference is required'],
      },
      gemstone: {
        type: String,
        default: 'None',
      },
      size: {
        type: String,
        default: 'To be determined',
      },
      budget: {
        min: {
          type: Number,
          required: [true, 'Minimum budget is required'],
          min: 0,
        },
        max: {
          type: Number,
          required: [true, 'Maximum budget is required'],
          min: 0,
        },
      },
      description: {
        type: String,
        required: [true, 'Design description is required'],
        maxlength: [2000, 'Description cannot exceed 2000 characters'],
      },
      inspiration: {
        type: String,
        maxlength: [1000, 'Inspiration cannot exceed 1000 characters'],
      },
      occasion: {
        type: String,
        default: 'Personal',
      },
    },
    referenceImages: [
      {
        type: String,
      },
    ],
    status: {
      type: String,
      enum: ['pending', 'reviewing', 'quoted', 'approved', 'in-progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    adminNotes: {
      type: String,
      default: '',
    },
    quotedPrice: {
      type: Number,
      min: 0,
    },
    estimatedDays: {
      type: Number,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const CustomRequest = mongoose.model('CustomRequest', customRequestSchema);

export default CustomRequest;
