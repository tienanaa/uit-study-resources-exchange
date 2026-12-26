const express = require('express');
const { isSupabaseConfigured } = require('../config/supabase');
const authController = require('../controllers/auth.controller');
const listingsController = require('../controllers/listings.controller');
const usersController = require('../controllers/users.controller');
const demandsController = require('../controllers/demands.controller');
const transactionsController = require('../controllers/transactions.controller');

const router = express.Router();

// Health check
router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'studex-uit-backend',
    supabaseConfigured: isSupabaseConfigured,
    timestamp: new Date().toISOString(),
  });
});

// Auth
router.post('/auth/register', authController.register);
router.post('/auth/verify-otp', authController.verifyOtp);
router.post('/auth/login', authController.login);

// Users & Availability (BR-11)
router.get('/users/:id/public-availability', usersController.getPublicAvailability);
router.put('/users/me/availability', usersController.upsertMyAvailability);

// Listings & Public Q&A
router.get('/listings', listingsController.getListings);
router.get('/listings/price-suggestion', listingsController.getPriceSuggestion);
router.get('/listings/:id', listingsController.getListingById);
router.post('/listings', listingsController.createListing);
router.post('/listings/:id/questions', listingsController.createQuestion);

// Demands & Matching (BR-07)
router.post('/demands', demandsController.createDemand);
router.get('/demands/:id/matches', demandsController.getDemandMatches);

// Transactions (BR-09)
router.post('/transactions', transactionsController.createTransaction);
router.patch('/transactions/:id/confirm', transactionsController.confirmTransaction);
router.patch('/transactions/:id/cancel', transactionsController.cancelTransaction);

module.exports = router;
