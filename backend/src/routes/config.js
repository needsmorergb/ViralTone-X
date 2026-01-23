import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
const router = Router();
router.get('/', async (req, res) => {
    const config = await prisma.config.findUnique({ where: { id: 'default' } });
    res.json(config);
});
router.post('/', async (req, res) => {
    const { keywords, minEngagement, hoursWindow } = req.body;
    const config = await prisma.config.upsert({
        where: { id: 'default' },
        update: { keywords, minEngagement, hoursWindow },
        create: { id: 'default', keywords, minEngagement, hoursWindow },
    });
    res.json(config);
});
export default router;
//# sourceMappingURL=config.js.map