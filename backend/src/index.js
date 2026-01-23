import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { WorkerService } from './services/worker.js';
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(helmet());
app.use(express.json());
// Initialize Services
const workerService = new WorkerService();
workerService.startWorker();
workerService.scheduleJob();
// Routes
import authRoutes from './routes/auth.js';
import configRoutes from './routes/config.js';
import postRoutes from './routes/posts.js';
import draftRoutes from './routes/drafts.js';
import pipelineRoutes from './routes/pipeline.js';
app.use('/auth', authRoutes);
app.use('/config', configRoutes);
app.use('/posts', postRoutes);
app.use('/drafts', draftRoutes);
app.use('/pipeline', pipelineRoutes);
app.get('/health', (req, res) => res.send({ status: 'ok' }));
app.listen(port, () => {
    console.log(`ViralTone X Backend listening at http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map