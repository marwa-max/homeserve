const Request = require('../models/Request');
const Service = require('../models/Service');

// @desc    Create a new request
// @route   POST /api/requests
const createRequest = async (req, res) => {
  try {
    const { service, description, address, scheduledDate } = req.body;
    
    // Check if service exists
    const serviceExists = await Service.findById(service);
    if (!serviceExists) {
      return res.status(404).json({ message: 'الخدمة غير موجودة' });
    }
    
    const request = await Request.create({
      user: req.user._id,
      service,
      description,
      address,
      scheduledDate,
      status: 'pending',
    });
    
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's requests
// @route   GET /api/requests/my-requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ user: req.user._id })
      .populate('service')
      .populate('assignedProvider', 'name phone')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get provider's requests
// @route   GET /api/requests/provider-requests
const getProviderRequests = async (req, res) => {
  try {
    // Get services owned by this provider
    const services = await Service.find({ provider: req.user._id });
    const serviceIds = services.map(service => service._id);
    
    const requests = await Request.find({ service: { $in: serviceIds } })
      .populate('service')
      .populate('user', 'name phone email')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update request status
// @route   PUT /api/requests/:id/status
const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await Request.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ message: 'الطلب غير موجود' });
    }
    
    // Check authorization
    const isProvider = req.user.role === 'provider' || req.user.role === 'admin';
    const isOwner = request.user.toString() === req.user._id.toString();
    
    if (!isProvider && !isOwner) {
      return res.status(403).json({ message: 'غير مصرح' });
    }
    
    request.status = status;
    if (status === 'completed') {
      request.completedDate = new Date();
    }
    
    await request.save();
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRequest, getMyRequests, getProviderRequests, updateRequestStatus };