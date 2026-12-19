const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    service: { type: String, required: [true, 'Service is required'], trim: true },
    address: { type: String, default: '', trim: true },
    phone: { type: String, required: [true, 'Phone is required'], trim: true },
    description: { type: String, required: [true, 'Problem description is required'], trim: true },
    preferredDate: { type: String, default: '' },
    image: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Worker Assigned', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
    assignedWorker: { type: mongoose.Schema.Types.ObjectId, ref: 'Worker', default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.models.ServiceRequest || mongoose.model('ServiceRequest', serviceRequestSchema);
