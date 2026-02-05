const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'عنوان الخدمة مطلوب'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'وصف الخدمة مطلوب']
  },
  category: {
    type: String,
    enum: ['plumbing', 'electricity', 'cleaning', 'maintenance', 'other'],
    required: [true, 'تصنيف الخدمة مطلوب']
  },
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // التسعير
  price: {
    type: Number,
    required: [true, 'سعر الخدمة مطلوب']
  },
  pricingModel: {
    type: String,
    enum: ['fixed', 'hourly', 'squareMeter'],
    default: 'fixed'
  },
  
  // الموقع
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      default: [0, 0]
    },
    address: String,
    city: String
  },
  
  // التقييمات
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  
  // التوفر
  availability: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    slots: [{
      start: String,
      end: String
    }]
  }],
  
  // الصور
  images: [{
    url: String,
    description: String
  }],
  
  // الحالة
  isActive: {
    type: Boolean,
    default: true
  },
  
  // الميزات
  features: [String]
}, {
  timestamps: true
});

// فهرس للموقع الجغرافي
serviceSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Service', serviceSchema);