import CustomRequest from '../models/CustomRequest.js';

// @desc    Get all custom requests
// @route   GET /api/custom-requests
// @access  Private (Admin only)
export const getAllCustomRequests = async (req, res, next) => {
  try {
    const requests = await CustomRequest.find({}).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single custom request by ID
// @route   GET /api/custom-requests/:id
// @access  Private (Admin only)
export const getCustomRequestById = async (req, res, next) => {
  try {
    const request = await CustomRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Custom request not found',
          code: 'REQUEST_NOT_FOUND',
        },
      });
    }

    res.status(200).json({
      success: true,
      request,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new custom request
// @route   POST /api/custom-requests
// @access  Public
export const createCustomRequest = async (req, res, next) => {
  try {
    const request = await CustomRequest.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Custom design request submitted successfully',
      request,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update custom request
// @route   PUT /api/custom-requests/:id
// @access  Private (Admin only)
export const updateCustomRequest = async (req, res, next) => {
  try {
    const request = await CustomRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Custom request not found',
          code: 'REQUEST_NOT_FOUND',
        },
      });
    }

    // Update fields
    if (req.body.status) request.status = req.body.status;
    if (req.body.adminNotes !== undefined) request.adminNotes = req.body.adminNotes;
    if (req.body.quotedPrice !== undefined) request.quotedPrice = req.body.quotedPrice;
    if (req.body.estimatedDays !== undefined) request.estimatedDays = req.body.estimatedDays;

    await request.save();

    res.status(200).json({
      success: true,
      message: 'Custom request updated successfully',
      request,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete custom request
// @route   DELETE /api/custom-requests/:id
// @access  Private (Admin only)
export const deleteCustomRequest = async (req, res, next) => {
  try {
    const request = await CustomRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Custom request not found',
          code: 'REQUEST_NOT_FOUND',
        },
      });
    }

    await CustomRequest.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Custom request deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
