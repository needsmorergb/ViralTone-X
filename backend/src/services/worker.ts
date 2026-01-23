import { Queue, Worker, Job } from 'bullmq';
import { CollectorService } from './collector.js';
import { RankerService } from './ranker.js';
import { AnalysisService } from './analysis.js';
import { WriterService } from './writer.js';
import { prisma } from '../lib/prisma.js';
import IORedis from 'ioredis';

const connection = new IORedis({
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
    maxRetriesPerRequest: null,
});

export const pipelineQueue = new Queue('ViralTonePipeline', { connection });

export class WorkerService {
    private collector = new CollectorService();
    private ranker = new RankerService();
    private analysis = new AnalysisService();
    private writer = new WriterService();

    async startWorker() {
        console.log("Starting ViralTone Worker...");

        new Worker('ViralTonePipeline', async (job: Job) => {
            const run = await prisma.workerRun.create({
                data: { status: 'started' }
            });

            try {
                console.log(`Job ${job.id} started...`);

                // 1. Collect
                const config = await prisma.config.findUnique({ where: { id: 'default' } });
                const query = config?.keywords.join(' OR ') || 'article writing';
                const newPostsCount = await this.collector.collectRecentPosts(
                    query,
                    config?.minEngagement || 50,
                    config?.hoursWindow || 48
                );
                await job.updateProgress({ stage: 'Ranking Content', percent: 25 });

                // 2. Rank
                const topPosts = await this.ranker.rankPosts();
                await job.updateProgress({ stage: 'Analyzing Signals', percent: 50 });

                // 3. Analyze top signals
                for (const post of topPosts.slice(0, 10)) {
                    await this.analysis.analyzePost(post.id, post.text);
                }

                const insights = await this.analysis.aggregateInsights();
                await job.updateProgress({ stage: 'Generating Draft', percent: 75 });

                // 4. Generate Draft
                const draft = await this.writer.generateArticle(insights);

                // 5. Update Run Status
                await prisma.workerRun.update({
                    where: { id: run.id },
                    data: {
                        status: 'completed',
                        newPosts: newPostsCount,
                        newDraftId: draft.id
                    }
                });

            } catch (error: any) {
                console.error("Pipeline failed:", error);
                await prisma.workerRun.update({
                    where: { id: run.id },
                    data: {
                        status: 'failed',
                        log: error.message
                    }
                });
                throw error;
            }
        }, { connection });
    }

    async scheduleJob() {
        await pipelineQueue.add('daily_run', {}, {
            repeat: {
                pattern: '0 */4 * * *', // Every 4 hours
            }
        });
    }
}
