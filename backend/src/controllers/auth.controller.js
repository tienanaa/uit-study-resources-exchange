const { supabase, requireSupabase } = require('../config/supabase');

const UIT_EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@gm\.uit\.edu\.vn$/i;

// POST /api/v1/auth/register (BR-01)
async function register(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { email, password, fullName } = req.body || {};
    if (!email || !UIT_EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({
        error: 'INVALID_UIT_EMAIL',
        message: 'Chỉ chấp nhận email sinh viên UIT có đuôi @gm.uit.edu.vn.',
      });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({
        error: 'WEAK_PASSWORD',
        message: 'Mật khẩu phải có ít nhất 6 ký tự.',
      });
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: { full_name: (fullName || '').trim() || email.split('@')[0] },
      },
    });

    if (error) return res.status(400).json({ error: 'AUTH_ERROR', message: error.message });

    return res.status(201).json({
      message: 'Đã gửi mã xác thực OTP tới email UIT của bạn.',
      user: data.user,
    });
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/auth/verify-otp
async function verifyOtp(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { email, token } = req.body || {};
    if (!email || !token) {
      return res.status(400).json({
        error: 'MISSING_FIELDS',
        message: 'Vui lòng nhập đầy đủ email và mã OTP 6 số.',
      });
    }

    const { data, error } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: String(token).trim(),
      type: 'signup',
    });

    if (error) return res.status(400).json({ error: 'INVALID_OTP', message: error.message });

    return res.json({
      message: 'Xác thực tài khoản UIT thành công.',
      session: data.session,
      user: data.user,
    });
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/auth/login
async function login(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({
        error: 'MISSING_FIELDS',
        message: 'Vui lòng nhập email và mật khẩu.',
      });
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error) return res.status(401).json({ error: 'LOGIN_FAILED', message: error.message });

    return res.json({
      session: data.session,
      user: data.user,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, verifyOtp, login };
