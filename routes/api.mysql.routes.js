const express = require('express');
const router = express.Router();
const controller = require('../controllers/api.mysql');

// Страницы (HBS)
router.get('/', controller.renderIndex);
router.get('/create', controller.renderCreate);
router.post('/create', controller.handleCreateForm);
router.get('/edit/:id', controller.renderEdit);
router.post('/edit/:id', controller.handleEditForm);
router.post('/delete/:id', controller.handleDeleteForm);

// JSON API
router.get('/music', controller.getMusic);
router.get('/music/:id', controller.getMusicById);
router.post('/music', controller.createMusic);
router.put('/music/:id', controller.updateMusic);
router.delete('/music/:id', controller.deleteMusic);

module.exports = router;
