const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service'
  },
  description: {
    type: String,
    required: [true, 'وصف الطلب مطلوب']
  },
  
  // الموقع
  address: {
    type: String,
    required: [true, 'العنوان مطلوب']
  },
  coordinates: {
    type: [Number]
  },
  
  // الحالة
  status: {
    type: String,
    enum: ['pending', 'assigned', 'inProgress', 'completed', 'cancelled'],
    default: 'pending'
  },
  
  // المقدم الموصى به
  assignedProvider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  // التقدير
  estimatedCost: Number,
  estimatedDuration: Number, // بالدقائق
  actualCost: Number,
  
  // المواعيد
  scheduledDate: Date,
  completedDate: Date,
  
  // المرفقات
  attachments: [{
    url: String,
    type: String,
    description: String
  }],
  
  // المراجعة
  review: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    date: Date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Request', requestSchema);