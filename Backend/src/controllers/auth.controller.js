import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const createToken = (user) =>
  jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  picture: user.picture,
});

const sendAuthResponse = (response, user, status = 200) =>
  response.status(status).json({
    user: publicUser(user),
    token: createToken(user),
  });

export const register = async (request, response, next) => {
  try {
    const { name, email, password } = request.body;

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof password !== 'string' ||
      password.length < 8
    ) {
      return response.status(400).json({
        message: 'Enter a name, valid email, and password with at least 8 characters',
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
    });

    return sendAuthResponse(response, user, 201);
  } catch (error) {
    return next(error);
  }
};

export const login = async (request, response, next) => {
  try {
    const { email, password } = request.body;

    if (typeof email !== 'string' || typeof password !== 'string') {
      return response.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select(
      '+passwordHash'
    );
    if (!user?.passwordHash || !(await bcrypt.compare(password, user.passwordHash))) {
      return response.status(401).json({ message: 'Invalid email or password' });
    }

    return sendAuthResponse(response, user);
  } catch (error) {
    return next(error);
  }
};

export const googleLogin = async (request, response, next) => {
  try {
    const { token } = request.body;
    if (typeof token !== 'string' || !token) {
      return response.status(400).json({ message: 'Google credential is required' });
    }

    let payload;
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch {
      return response.status(401).json({ message: 'Invalid Google credential' });
    }

    if (!payload?.sub || !payload.email || !payload.email_verified) {
      return response.status(401).json({ message: 'Google account email is not verified' });
    }

    let user = await User.findOne({ googleId: payload.sub });
    if (!user) {
      user = await User.findOne({ email: payload.email.toLowerCase() });
      if (user) {
        user.googleId = payload.sub;
        user.picture = payload.picture || user.picture;
        await user.save();
      } else {
        user = await User.create({
          name: payload.name || payload.email,
          email: payload.email,
          googleId: payload.sub,
          picture: payload.picture || '',
        });
      }
    }

    return sendAuthResponse(response, user);
  } catch (error) {
    return next(error);
  }
};