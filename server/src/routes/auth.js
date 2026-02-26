import express from 'express';
import Joi from 'joi';
import { validate } from '../middleware/validate.js';

const router = express.Router();

// Validation schema for user registration
const registerSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required',
    }),
  password: Joi.string()
    .min(8)
    .required()
    .messages({
      'string.min': 'Password must be at least 8 characters long',
      'any.required': 'Password is required',
    }),
  name: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name must not exceed 50 characters',
      'any.required': 'Name is required',
    }),
});

/**
 * POST /api/auth/register
 * Register a new user
 */
router.post('/register', validate(registerSchema), (req, res) => {
  const { email, password, name } = req.body;

  // Mock success response (no database integration yet)
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      id: Math.random().toString(36).substr(2, 9), // Mock user ID
      email,
      name,
      createdAt: new Date().toISOString(),
    },
  });
});

export default router;
