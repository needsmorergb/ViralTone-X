import { Queue } from 'bullmq';
export declare const pipelineQueue: Queue<any, any, string, any, any, string>;
export declare class WorkerService {
    private collector;
    private ranker;
    private analysis;
    private writer;
    startWorker(): Promise<void>;
    scheduleJob(): Promise<void>;
}
//# sourceMappingURL=worker.d.ts.map