const express = require('express');
const router = express.Router();
const mongoController = require('../controllers/api.mongoDB');

router.get('/music', mongoController.getMusic);
router.get('/music/:id', mongoController.getMusicById);
router.post('/music', mongoController.createMusic);
router.put('/music/:id', mongoController.updateMusic);
router.patch('/music/:id', mongoController.updateMusic);
router.delete('/music/:id', mongoController.deleteMusic);


module.exports = router;
