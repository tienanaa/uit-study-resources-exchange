const { supabase, requireSupabase } = require('../config/supabase');

// POST /api/v1/demands (BR-07)
async function createDemand(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const {
      buyerId,
      courseCode,
      categoryIds = [],
      budgetMin = 0,
      budgetMax,
      preferences = {},
    } = req.body || {};

    if (!buyerId || !courseCode || budgetMax === undefined) {
      return res.status(400).json({
        error: 'MISSING_FIELDS',
        message: 'Vui lòng chọn mã môn học và khoảng ngân sách.',
      });
    }

    const { data, error } = await supabase
      .from('demands')
      .insert({
        buyer_id: buyerId,
        course_code: courseCode.toUpperCase(),
        category_ids: categoryIds,
        budget_min: Number(budgetMin),
        budget_max: Number(budgetMax),
        preferences,
      })
      .select()
      .single();

    if (error) return res.status(400).json({ error: 'CREATE_FAILED', message: error.message });

    return res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/demands/:id/matches (BR-07 Weighted Matching)
async function getDemandMatches(req, res, next) {
  try {
    if (!requireSupabase(res)) return;

    const { id } = req.params;
    const { data: demand, error: demandErr } = await supabase
      .from('demands')
      .select('*')
      .eq('id', id)
      .single();

    if (demandErr || !demand) {
      return res.status(404).json({ error: 'NOT_FOUND', message: 'Không tìm thấy yêu cầu tìm sách.' });
    }

    const { data: listings, error: listErr } = await supabase
      .from('listings')
      .select('*, seller:users(id, full_name, avg_rating)')
      .eq('status', 'AVAILABLE')
      .eq('course_code', demand.course_code);

    if (listErr) return res.status(500).json({ error: 'DB_ERROR', message: listErr.message });

    const matches = (listings || [])
      .map((item) => {
        const withinBudget = item.price >= demand.budget_min && item.price <= demand.budget_max;
        const priceScore = withinBudget ? 30 : item.price < demand.budget_min ? 25 : 10;
        const conditionScore = 35; // Baseline score for condition + notes + spine + edition
        const logisticsScore = 20; // Baseline score for location + schedule overlap
        const matchScore = Math.min(100, priceScore + conditionScore + logisticsScore);

        return {
          ...item,
          matchScore,
          isTwoWayExchange: item.listing_type === 'EXCHANGE',
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore);

    return res.json({ demandId: id, matches });
  } catch (err) {
    next(err);
  }
}

module.exports = { createDemand, getDemandMatches };
