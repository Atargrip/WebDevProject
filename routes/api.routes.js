const express = require('express');
const router = express.Router();
const apiController = require('../controllers/api.controller');

router.get('/json', apiController.getJson);
router.get('/info', (req, res) => {
    res.status(429)});

router.get('/users', apiController.getUsers);
router.get('/users/:id', apiController.getUser);
router.get('/user', apiController.getUser);
router.get('/user/:id', apiController.getUser);
router.post('/users', apiController.createUser);
router.post('/user', apiController.createUser);

router.get('/music', apiController.getMusic);
router.get('/music/:id', apiController.getMusicById);
router.post('/music', apiController.createMusic);
router.delete('/music/:id', apiController.deleteMusic);
router.put('/music/:id', apiController.updateMusic);
router.patch('/music/:id', apiController.updateMusic);
router.put('/music', apiController.updateMusic);
router.patch('/music', apiController.updateMusic);

router.get('/users/:userId/favorites', apiController.getFavoriteTracks);
router.post('/users/:userId/favorites', apiController.addFavoriteTrack);
router.post('/users/:userId/favorites/:trackId', apiController.addFavoriteTrack);
router.delete('/users/:userId/favorites/:trackId', apiController.removeFavoriteTrack);

module.exports = router;
