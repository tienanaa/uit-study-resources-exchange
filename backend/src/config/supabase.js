const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

const isSupabaseConfigured =
  Boolean(supabaseUrl && supabaseKey) &&
  supabaseUrl.startsWith('http') &&
  !supabaseUrl.includes('your-project-ref');

const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    })
  : null;

function requireSupabase(res) {
  if (!supabase) {
    res.status(503).json({
      error: 'SUPABASE_NOT_CONFIGURED',
      message:
        'Chưa cấu hình kết nối Supabase. Vui lòng cập nhật SUPABASE_URL và SUPABASE_KEY trong backend/.env và chạy migration trong backend/supabase/migrations/.',
    });
    return false;
  }
  return true;
}

module.exports = {
  supabase,
  isSupabaseConfigured,
  requireSupabase,
};
