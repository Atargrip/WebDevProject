const express = require('express');
const router = express.Router();
const pageController = require('../controllers/page.controller');

router.get('/html', pageController.getHtml);
router.get('/contact', pageController.getContact);
router.get('/', pageController.getHtml);
router.get('/text', pageController.getText);
router.get('/hello', pageController.getHello);

module.exports = router;
