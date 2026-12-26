const { supabase, requireSupabase } = require('../config/supabase');

// GET /api/v1/users/:id/public-availability (BR-11: STRICTLY FREE_PUBLIC ONLY)
async function getPublicAvailability(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { id } = req.params;
    const { data, error } = await supabase
      .from('user_availability_slots')
      .select('id, day_of_week, start_time, end_time, preferred_location')
      .eq('user_id', id)
      .eq('slot_type', 'FREE_PUBLIC')
      .order('day_of_week', { ascending: true })
      .order('start_time', { ascending: true });

    if (error) return res.status(500).json({ error: 'DB_ERROR', message: error.message });

    return res.json({ userId: id, freeSlots: data || [] });
  } catch (err) {
    next(err);
  }
}

// PUT /api/v1/users/me/availability
async function upsertMyAvailability(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { userId, slots = [] } = req.body || {};
    if (!userId || !Array.isArray(slots)) {
      return res.status(400).json({ error: 'INVALID_PAYLOAD', message: 'Thiếu userId hoặc danh sách khung giờ.' });
    }

    await supabase.from('user_availability_slots').delete().eq('user_id', userId);

    if (slots.length === 0) {
      return res.json({ message: 'Đã lưu lịch rảnh.', slots: [] });
    }

    const rows = slots.map((s) => ({
      user_id: userId,
      day_of_week: s.dayOfWeek,
      start_time: s.startTime,
      end_time: s.endTime,
      slot_type: s.slotType === 'PRIVATE_CLASS' ? 'PRIVATE_CLASS' : 'FREE_PUBLIC',
      preferred_location: s.preferredLocation || null,
    }));

    const { data, error } = await supabase.from('user_availability_slots').insert(rows).select();
    if (error) return res.status(400).json({ error: 'SAVE_FAILED', message: error.message });

    return res.json({ message: 'Đã lưu lịch rảnh thành công.', slots: data });
  } catch (err) {
    next(err);
  }
}

module.exports = { getPublicAvailability, upsertMyAvailability };
