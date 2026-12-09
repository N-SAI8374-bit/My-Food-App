const DEFAULT_AVATARS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
];

// In-memory mock user store for demonstration
const users = [
  {
    id: 'usr-1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    password: 'password123',
    phone: '+91 98765 43210',
    address: 'Flat 402, Royal Palms, Green Glen Layout, Downtown Metro',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date('2024-01-15').toISOString(),
  },
  {
    id: 'usr-2',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'password123',
    phone: '+91 98123 45678',
    address: 'Villa 12, Palm Meadows, Whitefield',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date('2024-03-10').toISOString(),
  },
  {
    id: 'usr-3',
    name: 'Demo Foodie',
    email: 'demo@flavorfleet.com',
    password: 'demo123',
    phone: '+91 99999 88888',
    address: 'Penthouse 8B, Sky Tower, Metro Center',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date('2024-05-01').toISOString(),
  },
];

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    avatar: user.avatar,
  };
}

/**
 * Handle login, signup, forgot-password, and demo auth actions.
 */
export function handleAuth(req, res) {
  try {
    const { action, email, password, name, phone, address } = req.body || {};

    if (action === 'login') {
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Please enter both email and password.',
        });
      }

      const cleanEmail = email.trim().toLowerCase();
      const user = users.find((u) => u.email.toLowerCase() === cleanEmail);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'No account found with this email. Please sign up.',
        });
      }

      if (user.password !== password) {
        return res.status(401).json({
          success: false,
          message: 'Incorrect password. Try again or click "Forgot Password".',
        });
      }

      return res.json({
        success: true,
        message: `Welcome back, ${user.name}! 🍕`,
        user: sanitizeUser(user),
        token: `jwt_mock_${user.id}_${Date.now()}`,
      });
    }

    if (action === 'signup') {
      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and password are required.',
        });
      }

      const cleanEmail = email.trim().toLowerCase();
      const existing = users.find((u) => u.email.toLowerCase() === cleanEmail);

      if (existing) {
        return res.status(409).json({
          success: false,
          message: 'An account with this email already exists. Please log in.',
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters long.',
        });
      }

      const randomAvatar =
        DEFAULT_AVATARS[Math.floor(Math.random() * DEFAULT_AVATARS.length)];

      const newUser = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: cleanEmail,
        password,
        phone: phone ? phone.trim() : '+91 98765 00000',
        address: address ? address.trim() : 'Downtown Metro, Central City',
        avatar: randomAvatar,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);

      return res.status(201).json({
        success: true,
        message: `Account created successfully! Welcome to FlavorFleet, ${newUser.name}! 🎉`,
        user: sanitizeUser(newUser),
        token: `jwt_mock_${newUser.id}_${Date.now()}`,
      });
    }

    if (action === 'forgot-password') {
      if (!email) {
        return res.status(400).json({
          success: false,
          message: 'Please provide your registered email address.',
        });
      }

      return res.json({
        success: true,
        message: `Password reset instructions have been sent to ${email}. Please check your inbox! 📬`,
      });
    }

    if (action === 'demo') {
      const demoUser = users[0];
      return res.json({
        success: true,
        message: `Logged in as demo user ${demoUser.name}! 🚀`,
        user: sanitizeUser(demoUser),
        token: `jwt_mock_demo_${Date.now()}`,
      });
    }

    return res.status(400).json({
      success: false,
      message: 'Invalid action provided.',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Authentication failed: ' + error.message,
    });
  }
}
