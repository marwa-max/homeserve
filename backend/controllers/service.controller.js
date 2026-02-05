const Service = require('../models/Service');
const User = require('../models/User');

// @desc    Create a new service
// @route   POST /api/services
const createService = async (req, res) => {
  try {
    const { title, description, category, price, location, images } = req.body;

    // Check if user is provider
    if (req.user.role !== 'provider' && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'غير مصرح كمزود' });
    }

    const service = await Service.create({
      title,
      description,
      category,
      provider: req.user._id,
      price,
      location,
      images,
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all services
// @route   GET /api/services
const getServices = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;
    
    let query = {};
    
    // Filter by category
    if (category) {
      query.category = category;
    }
    
    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    // Search in title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const services = await Service.find(query)
      .populate('provider', 'name email phone rating')
      .sort({ createdAt: -1 });
    
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
      .populate('provider', 'name email phone rating profileImage');
    
    if (!service) {
      return res.status(404).json({ message: 'الخدمة غير موجودة' });
    }
    
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update service
// @route   PUT /api/services/:id
const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    
    if (!service) {
      return res.status(404).json({ message: 'الخدمة غير موجودة' });
    }
    
    // Check if user is owner or admin
    if (service.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'غير مصرح' });
    }
    
    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.json(updatedService);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    
    if (!service) {
      return res.status(404).json({ message: 'الخدمة غير موجودة' });
    }
    
    // Check if user is owner or admin
    if (service.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'غير مصرح' });
    }
    
    await service.deleteOne();
    res.json({ message: 'تم حذف الخدمة' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createService, getServices, getServiceById, updateService, deleteService };