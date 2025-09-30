const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser);        // Add user
router.get('/', userController.getAllUsers);        // Get all users
router.get('/:id', userController.getUserById);     // Get one user
router.put('/:id', userController.updateUser);      // Update user
router.delete('/:id', userController.deleteUser);   // Delete user

module.exports = router;