const express = require('express')
const { createShortUrl, redirectUrl, getUserUrls, deleteUrl, getAnalytics } = require('../controllers/url')
const protect = require('../middleware/auth')

const router = express.Router()

router.post('/shorten', protect, createShortUrl)
router.get('/my', protect, getUserUrls)
router.get('/:shortCode', redirectUrl)
router.delete('/:id', protect, deleteUrl);
router.get('/analytics/:id', protect, getAnalytics);

module.exports = router;