import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
const router = Router();
router.get('/', async (req, res) => {
    const drafts = await prisma.draft.findMany({
        orderBy: { createdAt: 'desc' }
    });
    res.json(drafts);
});
router.get('/:id', async (req, res) => {
    const draft = await prisma.draft.findUnique({
        where: { id: req.params.id }
    });
    res.json(draft);
});
router.patch('/:id', async (req, res) => {
    const { status, body, title } = req.body;
    const draft = await prisma.draft.update({
        where: { id: req.params.id },
        data: { status, body, title }
    });
    res.json(draft);
});
export default router;
//# sourceMappingURL=drafts.js.map