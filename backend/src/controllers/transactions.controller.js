const { supabase, requireSupabase } = require('../config/supabase');

// POST /api/v1/transactions (Buyer sends meetup request -> PENDING)
async function createTransaction(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const {
      conversationId,
      listingId,
      exchangeListingId = null,
      buyerId,
      sellerId,
      meetupTime,
      meetupLocation,
    } = req.body || {};

    if (!conversationId || !listingId || !buyerId || !sellerId) {
      return res.status(400).json({ error: 'MISSING_FIELDS', message: 'Thiếu thông tin giao dịch.' });
    }

    const { data, error } = await supabase
      .from('transactions')
      .insert({
        conversation_id: conversationId,
        listing_id: listingId,
        exchange_listing_id: exchangeListingId,
        buyer_id: buyerId,
        seller_id: sellerId,
        meetup_time: meetupTime || null,
        meetup_location: meetupLocation || null,
        status: 'PENDING',
      })
      .select()
      .single();

    if (error) return res.status(400).json({ error: 'CREATE_FAILED', message: error.message });

    return res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/v1/transactions/:id/confirm (BR-09 ACID Lock via Supabase RPC)
async function confirmTransaction(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { id } = req.params;
    const { sellerId } = req.body || {};
    if (!sellerId) {
      return res.status(400).json({ error: 'MISSING_SELLER_ID', message: 'Thiếu sellerId.' });
    }

    const { data, error } = await supabase.rpc('confirm_transaction', {
      p_tx_id: id,
      p_seller_id: sellerId,
    });

    if (error) return res.status(409).json({ error: 'CONFIRM_CONFLICT', message: error.message });

    return res.json({ message: 'Đã xác nhận giao dịch và khóa bài đăng.', transaction: data });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/v1/transactions/:id/cancel (Requires cancelReason)
async function cancelTransaction(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { id } = req.params;
    const { actorId, cancelReason } = req.body || {};
    if (!actorId || !cancelReason || !cancelReason.trim()) {
      return res.status(400).json({
        error: 'MISSING_CANCEL_REASON',
        message: 'Bắt buộc nhập lý do khi hủy giao dịch.',
      });
    }

    const { data, error } = await supabase.rpc('cancel_transaction', {
      p_tx_id: id,
      p_actor_id: actorId,
      p_reason: cancelReason.trim(),
    });

    if (error) return res.status(400).json({ error: 'CANCEL_FAILED', message: error.message });

    return res.json({ message: 'Đã hủy giao dịch và mở bán lại bài đăng.', transaction: data });
  } catch (err) {
    next(err);
  }
}

module.exports = { createTransaction, confirmTransaction, cancelTransaction };
