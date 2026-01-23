import { Router } from 'express';
import { pipelineQueue } from '../services/worker.js';
const router = Router();
// Manual trigger endpoint
router.post('/trigger', async (req, res) => {
    try {
        const job = await pipelineQueue.add('manual_run', {}, {
            priority: 1, // High priority for manual runs
        });
        res.json({
            success: true,
            jobId: job.id,
            message: 'Analysis pipeline started'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});
// Get job status
router.get('/status/:jobId', async (req, res) => {
    try {
        const job = await pipelineQueue.getJob(req.params.jobId);
        if (!job) {
            return res.status(404).json({ error: 'Job not found' });
        }
        const state = await job.getState();
        const progress = job.progress;
        res.json({
            id: job.id,
            state,
            progress,
            data: job.data,
            returnvalue: job.returnvalue
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
export default router;
//# sourceMappingURL=pipeline.js.map