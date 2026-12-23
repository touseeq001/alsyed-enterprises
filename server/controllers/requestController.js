const ServiceRequest = require('../models/ServiceRequest');
const Worker = require('../models/Worker');

exports.createRequest = async (req, res) => {
  try {
    const request = await ServiceRequest.create({
      ...req.body,
      customer: req.user._id,
    });
    res.status(201).json({ success: true, request });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create service request', error: error.message });
  }
};

exports.getRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find()
      .populate('customer', 'name email phone')
      .populate('assignedWorker', 'name phone skills')
      .sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch requests', error: error.message });
  }
};

exports.getMyRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find({ customer: req.user._id })
      .populate('assignedWorker', 'name phone skills')
      .sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch your requests', error: error.message });
  }
};

exports.updateRequest = async (req, res) => {
  try {
    const request = await ServiceRequest.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    res.json({ success: true, request });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update request', error: error.message });
  }
};

exports.assignWorker = async (req, res) => {
  try {
    const { workerId } = req.body;
    const worker = await Worker.findById(workerId);
    if (!worker) return res.status(404).json({ success: false, message: 'Worker not found' });

    const request = await ServiceRequest.findByIdAndUpdate(
      req.params.id,
      { assignedWorker: workerId, status: 'Worker Assigned' },
      { new: true, runValidators: true }
    );

    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    res.json({ success: true, request });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to assign worker', error: error.message });
  }
};
exports.deleteRequest = async (req, res) => {
  try {
    const request = await ServiceRequest.findByIdAndDelete(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    res.json({ success: true, message: 'Request deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete request', error: error.message });
  }
};