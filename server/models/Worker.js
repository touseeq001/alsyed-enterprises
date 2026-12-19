const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Worker name is required'], trim: true },
    phone: { type: String, required: [true, 'Phone is required'], trim: true },
    skills: [{ type: String, trim: true }],
    location: { type: String, default: '', trim: true },
    availability: { type: String, default: 'Available', trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Worker || mongoose.model('Worker', workerSchema);
