import { getHistory, getHoldings, getSummary } from '../services/portfolio-service.js';

export async function holdings(req, res) {
  res.json({ success: true, data: await getHoldings(req.user._id) });
}

export async function summary(req, res) {
  res.json({ success: true, data: await getSummary(req.user._id) });
}

export async function history(req, res) {
  res.json({ success: true, data: await getHistory(req.user._id, req.validated.query.range) });
}
