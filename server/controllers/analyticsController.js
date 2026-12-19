const User = require('../models/User');
const Service = require('../models/Service');
const ServiceRequest = require('../models/ServiceRequest');
const Review = require('../models/Review');

exports.getAnalytics = async (req, res) => {
  try {
    const [customers, services, requests, completedJobs, reviews] = await Promise.all([
      User.countDocuments({ role: 'customer' }),
      Service.countDocuments({ isActive: true }),
      ServiceRequest.countDocuments(),
      ServiceRequest.countDocuments({ status: 'Completed' }),
      Review.find({ approved: true }),
    ]);

    const averageRating = reviews.length > 0
      ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length).toFixed(1)
      : '0.0';

    res.json({
      success: true,
      analytics: {
        totalCustomers: customers,
        totalServices: services,
        totalRequests: requests,
        completedJobs: completedJobs,
        reviewsCount: reviews.length,
        averageRatings: Number(averageRating),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch analytics', error: error.message });
  }
};
