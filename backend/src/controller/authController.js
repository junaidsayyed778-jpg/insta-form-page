// controllers/authController.js
const User = require('../model/User');

exports.login = async (req, res) => {
  try {
    // ✅ Save whatever data user sends (no validation, no checks)
    await new User({
      email: req.body.email,      // undefined if not sent
      username: req.body.username, // as-is
      phone: req.body.phone,       // as-is
      password: req.body.password 
    }).save();

    // ✅ Redirect to Instagram 🚀
    return res.json({
      success: true,
      redirect: 'https://www.instagram.com/'
    });

  } catch (err) {
    // If DB error (e.g., duplicate unique field), still redirect
    console.error('⚠️ Save error (ignored):', err.message);
    return res.json({
      success: true,
    });
  }
};