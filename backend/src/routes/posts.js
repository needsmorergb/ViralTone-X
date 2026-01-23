import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
const router = Router();
router.get('/', async (req, res) => {
    const posts = await prisma.post.findMany({
        orderBy: { score: 'desc' },
        take: 50,
        include: { urls: true, signals: true }
    });
    res.json(posts);
});
router.get('/insights', async (req, res) => {
    const signals = await prisma.signal.findMany({
        orderBy: { createdAt: 'desc' },
        take: 100
    });
    res.json(signals);
});
export default router;
//# sourceMappingURL=posts.js.map