const { supabase, requireSupabase } = require('../config/supabase');

// GET /api/v1/listings (BR-05, BR-06)
async function getListings(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const {
      courseCode,
      listingType,
      priceMin,
      priceMax,
      onlyAvailable = 'true',
      q,
    } = req.query;

    let query = supabase
      .from('listings')
      .select('*, seller:users(id, full_name, avg_rating, review_count), course:courses(code, name)')
      .order('created_at', { ascending: false });

    if (onlyAvailable === 'true') {
      query = query.eq('status', 'AVAILABLE');
    }
    if (courseCode) query = query.eq('course_code', courseCode.toUpperCase());
    if (listingType) query = query.eq('listing_type', listingType.toUpperCase());
    if (priceMin !== undefined && priceMin !== '') query = query.gte('price', Number(priceMin));
    if (priceMax !== undefined && priceMax !== '') query = query.lte('price', Number(priceMax));
    if (q) query = query.ilike('title', `%${q}%`);

    const { data, error } = await query;
    if (error) return res.status(500).json({ error: 'DB_ERROR', message: error.message });

    return res.json({ items: data || [], total: (data || []).length });
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/listings/price-suggestion (BR-08)
async function getPriceSuggestion(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { courseCode } = req.query;
    if (!courseCode) {
      return res.status(400).json({ error: 'MISSING_COURSE_CODE', message: 'Thiếu mã môn học.' });
    }

    const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString();
    const { data, error } = await supabase
      .from('listings')
      .select('price')
      .eq('course_code', courseCode.toUpperCase())
      .eq('status', 'SOLD')
      .gt('price', 0)
      .gte('updated_at', since)
      .order('price', { ascending: true });

    if (error) return res.status(500).json({ error: 'DB_ERROR', message: error.message });

    const prices = (data || []).map((row) => row.price);
    if (prices.length < 3) {
      return res.json({
        fallback: true,
        sampleCount: prices.length,
        message: 'Chưa đủ dữ liệu giao dịch cho môn này (gợi ý tham khảo: 50%–70% giá gốc).',
      });
    }

    const mid = Math.floor(prices.length / 2);
    const median =
      prices.length % 2 === 0 ? Math.round((prices[mid - 1] + prices[mid]) / 2) : prices[mid];

    return res.json({
      fallback: false,
      sampleCount: prices.length,
      min: prices[0],
      median,
      max: prices[prices.length - 1],
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/listings/:id
async function getListingById(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { id } = req.params;
    const { data, error } = await supabase
      .from('listings')
      .select(
        '*, seller:users(id, full_name, avg_rating, review_count), course:courses(code, name), questions:listing_questions(*)'
      )
      .eq('id', id)
      .single();

    if (error) return res.status(404).json({ error: 'NOT_FOUND', message: 'Không tìm thấy bài đăng.' });

    return res.json(data);
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/listings (BR-02, BR-03, BR-04)
async function createListing(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const {
      sellerId,
      courseCode,
      title,
      description,
      listingType,
      price,
      conditionAttributes = {},
      images = [],
      desiredExchangeCourse = null,
    } = req.body || {};

    if (!sellerId || !title || !listingType) {
      return res.status(400).json({
        error: 'MISSING_FIELDS',
        message: 'Thiếu thông tin bắt buộc (sellerId, title, listingType).',
      });
    }

    const normalizedType = String(listingType).toUpperCase();
    const finalPrice = normalizedType === 'FREE' ? 0 : Math.max(0, Number(price) || 0);

    const { data, error } = await supabase
      .from('listings')
      .insert({
        seller_id: sellerId,
        course_code: courseCode ? courseCode.toUpperCase() : null,
        title: title.trim(),
        description: description || null,
        listing_type: normalizedType,
        price: finalPrice,
        condition_attributes: conditionAttributes,
        images,
        desired_exchange_course: desiredExchangeCourse,
      })
      .select()
      .single();

    if (error) return res.status(400).json({ error: 'CREATE_FAILED', message: error.message });

    return res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/listings/:id/questions
async function createQuestion(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { id } = req.params;
    const { askerId, question } = req.body || {};
    if (!askerId || !question || !question.trim()) {
      return res.status(400).json({ error: 'MISSING_FIELDS', message: 'Vui lòng nhập nội dung câu hỏi.' });
    }

    const { data, error } = await supabase
      .from('listing_questions')
      .insert({ listing_id: id, asker_id: askerId, question: question.trim() })
      .select()
      .single();

    if (error) return res.status(400).json({ error: 'CREATE_FAILED', message: error.message });

    return res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getListings,
  getPriceSuggestion,
  getListingById,
  createListing,
  createQuestion,
};
