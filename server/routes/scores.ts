import { Router, Request, Response } from 'express';
import db from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, (req: Request, res: Response): void => {
  const { score, treasureFound } = req.body ?? {};

  if (typeof score !== 'number' || typeof treasureFound !== 'boolean') {
    res.status(400).json({ error: 'score (number) and treasureFound (boolean) are required' });
    return;
  }

  const result = db
    .prepare('INSERT INTO game_scores (user_id, score, treasure_found) VALUES (?, ?, ?)')
    .run(req.user!.id, score, treasureFound ? 1 : 0);

  res.status(201).json({ id: result.lastInsertRowid });
});

router.get('/me', requireAuth, (req: Request, res: Response): void => {
  const rows = db
    .prepare(
      'SELECT id, score, treasure_found, played_at FROM game_scores WHERE user_id = ? ORDER BY played_at DESC LIMIT 20'
    )
    .all(req.user!.id) as { id: number; score: number; treasure_found: number; played_at: number }[];

  const scores = rows.map((r) => ({
    id: r.id,
    score: r.score,
    treasureFound: r.treasure_found === 1,
    playedAt: new Date(r.played_at * 1000).toISOString(),
  }));

  res.status(200).json({ scores });
});

export default router;
